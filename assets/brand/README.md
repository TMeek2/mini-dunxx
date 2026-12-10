# Brand assets

| File | Size | Use |
|---|---|---|
| `hero.jpg` | 1600 × 800 | README banner |
| `social-preview.jpg` | 1280 × 640 | GitHub social preview (Settings → General → Social preview) |
| `mark.png` | 1024 × 1024, transparent | Logo mark |
| `mark-512.png`, `mark-180.png` | | Avatars and touch icons |
| `mark-32.png` | 32 × 32 | Favicon. Uses the solid-net version of the mark, which stays clear at tiny sizes; the control page and wiring map embed it |
| `mascot.png` | 512 × 512, transparent | Sticker for docs, issues and posts |
| `../../docs/images/workbench.jpg` | 1248 × 832 | Build log illustration |

## How they were made

The artwork was made with AI image models in December 2026, then picked, edited and cropped by hand:

- **Hero:** GPT Image 2. Generated, then edited in place to add the circuit-trace details.
- **Mark, mascot, workbench:** Nano Banana 3. Generated, then simplified over two more rounds of edits so the mark reads at 32 px.

Both models got the same brief, and the best result for each asset was kept. Small refinements were made by editing the chosen image rather than re-rolling, which keeps the style consistent.

## Brief

Reuse this when making new art for the project so it stays consistent.

**Mood.** Saturday-morning family fun center at night. Joyful, loud and chunky, but crafted, like modern indie game key art with an electronics wink.

**Palette.**

| Role | Colors |
|---|---|
| Purples | `#13061F`, `#2A0F52`, `#6A2BBF`, `#9B4DFF` |
| Accents | lime `#3DF58A`, orange `#FF8A1C`, hot pink `#FF3DA8`, yellow `#FFD21F`, cyan `#3EE0FF` (sparingly) |
| Outline | `#13061F` |
| Highlight | `#F8F1FF` |

**Type.** Chunky, blocky all-caps display lettering like [Bungee](https://fonts.google.com/specimen/Bungee), with a thick dark outline and a solid offset shadow. The control page uses Bungee itself.

**Motifs.**
- the four-color stripe from the real cabinet (lime, orange, pink, yellow)
- a hoop sliding sideways on a rail, with speed lines
- seven-segment LED digits
- paper tickets
- circuit traces on the ball

**Avoid.**
- real brand logos and trademarks
- generic stock clip art
- extra or garbled text
- detail that turns to mush at small sizes

**Prompting tips that worked.**
- Write the prompt as scene, subject, details, constraints, intended use.
- Give exact hex colors.
- Put any text in quotes and say "render exactly once, verbatim".
- For a logo, cap it at a handful of flat shapes, then check it at 32 px.
- To refine, pass the chosen image back in and say "change only X; keep everything else the same".
