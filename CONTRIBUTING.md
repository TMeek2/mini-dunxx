# Contributing

Thanks for helping. Restoring old arcade machines goes faster when people share what they find.

## Ways to help

- **Add a machine.** Map another redemption game's connectors to the same controller. See [Adding a machine](docs/machines/adding-a-machine.md).
- **Answer an open question.** The [Mini Dunxx profile](docs/machines/ice-mini-dunxx.md#open-questions) lists things nobody has measured yet.
- **Write firmware.** The plan is in [firmware/README.md](firmware/README.md).
- **Improve the control page.** It's one HTML file in [web/](web/).
- **Share your build.** Photos, measurements and what went wrong are all useful. Open an issue or add a [build log](docs/build-log/) post.

## Before you open a pull request

1. Keep the change focused on one thing.
2. Run the tests: `node --test 'web/test/*.test.mjs'` (Node.js 22 or newer).
3. If you changed the control page, open `web/index.html` in a browser at phone and desktop widths and use what you changed.
4. Don't add service manuals or datasheets. Link to the publisher.
5. Use the pull request template: what was wrong, what changed, how you checked it.

## Using AI coding agents

The repo is set up for Claude Code and Codex with the pstack and tstack skills. [AGENTS.md](AGENTS.md) says which skill to use when. You're responsible for what your agent submits: run it and check it yourself.

## Licenses

By contributing, you agree that code you add is under the [MIT License](LICENSE) and docs, diagrams and photos are under [CC BY 4.0](LICENSE-docs). Only submit photos you took or have the right to share.

## Conduct

Be kind. See the [code of conduct](CODE_OF_CONDUCT.md).
