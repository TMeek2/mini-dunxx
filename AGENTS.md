# Agent guide

Instructions for AI coding agents (Claude Code, Codex, Cursor) working in this repo. People can read it too; it's the same workflow the maintainers follow.

## The project

An ESP32-S3 replacement controller for the ICE Mini Dunxx arcade machine, and for other redemption games with dead boards. See [README.md](README.md). Key places:

- `web/index.html`: the control page. One file, no build step, no frameworks, no dependencies. Keep it that way; the ESP32 serves it from flash, so size matters (now about 28 KB gzipped).
- `web/PROTOCOL.md`: the WebSocket contract between the page and the firmware. Change the page, the demo machine and this file together.
- `docs/`: hardware guides and machine profiles, written for hobbyists.
- `firmware/`: not written yet; see its README for the plan.

## Skills

This repo uses two skill packs. Both are MIT licensed.

- **pstack** by Lauren Tan. Claude Code offers to install it when you open the repo (`.claude/settings.json`). Otherwise run `/plugin marketplace add cursor/plugins`, then `/plugin install pstack@cursor-plugins`. In Cursor, run `/add-plugin pstack`.
- **tstack** by Theo Browne. Vendored in `.claude/skills/` for Claude Code. For Codex, copy those folders into `~/.codex/skills/`.

When to use which:

| Situation | Skill |
|---|---|
| Any change that needs rigor: a bug, a feature, a refactor | `/pstack:poteto-mode` first; it picks the playbook and the other skills |
| A bug you can't explain yet | `/pstack:tdd` or poteto-mode's investigation playbook: reproduce first |
| Before review, on the files you touched | `/pstack:unslop`, then `/pstack:no-comments` |
| "What could this break?" | `/pstack:blast-radius` |
| A change you're not sure about | `/pstack:interrogate` |
| A visible change to the control page | `council` (tstack): three models from different providers score it |
| Taking a change to a merged PR | `full-send` (tstack), or `full-stop` to stop before merging |
| Filing a PR | `file-pr` (tstack) |
| Watching CI and review bots | `babysit-pr` (tstack) |

## Review models

`council` and `sol-loop` pick "the latest" model from each provider unless told otherwise. In this repo, use:

- **OpenAI seat and sol-loop:** GPT-6.1 Sol. Newer 6.2 Sol models report many plausible but unproven findings, and small changes balloon chasing them.
- **Google seat:** Gemini through Google's own CLI or an API key. Never through a shared or pooled subscription login.
- **Anthropic seat:** the latest Claude Opus.

If a seat isn't available, run the others and say so. Don't fill it with a second model from the same provider.

## Rules

1. **Prove it.** Run the change, not just the tests. For the control page, open `web/index.html` in a browser (it runs a demo machine) at 360 px and 1200 px wide and use the part you changed.
2. **Tests pass before every push:** `node --test 'web/test/*.test.mjs'`. If you change the demo machine or the protocol, add a test that would fail without your change.
3. **Small, focused changes.** Follow the patterns already in the file. No new dependencies or build steps for the control page.
4. **Safety first in hardware docs.** Never suggest working on mains wiring with power connected. Keep the warnings in `docs/safety.md` true for any change you make.
5. **No copyrighted manuals or datasheets in the repo.** Link to where the publisher hosts them.
6. **Plain writing.** Docs are for hobbyists. Short sentences, no jargon without a line explaining it.
7. **Commits:** `area: lowercase summary` under 70 characters, for example `web: keep in-flight edits on save`. Areas: `web`, `firmware`, `docs`, `repo`.
