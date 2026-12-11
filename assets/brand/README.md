# Brand assets

| File | Size | Use |
|---|---|---|
| `hero.jpg` | 1600 × 800 | README banner |
| `social-preview.jpg` | 1280 × 640 | GitHub social preview (Settings → General → Social preview) and the `og:image` for the web pages |
| `flyer.jpg` | 1200 × 800 | Posts and announcements, styled as a 1990s sales flyer |
| `mark.png` | 1024 × 1024, transparent | Logo mark: a die-cut cabinet decal with "md" in the yellow bubble lettering |
| `mark-512.png` | 512 × 512, transparent | Avatars |
| `mark-180.png` | 180 × 180, opaque | Touch icon, on the cabinet's lavender |
| `mark-32.png` | 32 × 32, transparent | Favicon. The control page and wiring map embed these exact bytes |
| `token.png` | 512 × 512, transparent | Secondary mark: a brass play token |
| `../../docs/images/workbench.jpg` | 1200 × 800 | Build log illustration |

![The 1990s-style flyer: the cabinet on the left, the title on a yellow starburst on the right](flyer.jpg)

## How they were made

The artwork was made with AI image models in December 2026, then picked, edited and cropped by hand:

- **Hero, flyer, mark, token, workbench:** GPT Image 2.
- **Comparison set:** Nano Banana 3 got the same brief for every asset; GPT Image 2's results won each time.

Every refinement was an edit of the chosen image ("change only X; keep everything else the same") rather than a re-roll, which keeps the style consistent. The lettering and its i-dots, the hero's tagline and open cage, the flyer's basketballs, the mark's letters and the workbench's parts were all fixed that way.

## Brief

Reuse this when making new art for the project so it stays consistent.

**Idea.** The machine itself, as it looked in a family fun center around 2003. The art borrows the real cabinet's look, not its logo.

**Look of the real cabinet.**
- lavender laminate sides, a hot magenta wire cage with a peaked roof and an open front, chrome edge trim
- cut-paper shapes with thin black outlines: a cobalt blue swoosh, lemon yellow bars, lime green blobs, red dots, magenta fans
- a red seven-segment score display, an hourglass timer, small tilted yellow labels in lowercase slab type
- a tray of worn orange rubber mini basketballs

**Lettering.** Our own: fat, rounded lowercase bubble letters in lemon yellow with a thick black outline and a hard black shadow, on a gently bouncing baseline. The dots on the i's are plain round dots in the same yellow and outline as the letters, not basketballs. Don't use black wedge-serif letters with red dots over the i's. That is the manufacturer's registered logo, and an earlier version of this art came too close to it.

**Palette.**

| Role | Colors |
|---|---|
| Cabinet | lavender `#A57FD8`, cage magenta `#E0198A` |
| Shapes | cobalt `#1F4FC8`, lemon `#FFE02A`, lime `#A6E22E`, red `#E8231F` |
| Lettering | lemon `#FFE02A` fill, black `#111111` outline and shadow |

**Make it look real, not generated.**
- Describe a real object and how it was made: a screen-printed decal on laminate, a scanned flyer printed on coated paper, a die-cut vinyl sticker.
- Name a film stock (Kodak Gold 400) and add wear: scuffs, lifted sticker edges, slight misregistration, halftone dots.
- Leave out quality buzzwords ("8k", "masterpiece") and glossy 3D, chrome, synthwave or vector looks.

**Text.** Use only these words: "mini dunxx", "OLD BODY, NEW BRAIN", "score", "time", "88", "md", and on the token "MINI DUNXX" and "GOOD FOR ONE PLAY". Put each in quotes and say "exactly once, verbatim". Anything else the model writes on its own (background signs, sticker text) comes out as gibberish, so ask for it to have no letters.

**Check before you keep it.**
- Zoom in on repeated objects: basketball seams, cage wires, LED segments, chip legs.
- Put the lettering next to the manufacturer's logo and make sure it's clearly different.
- Look for fake text anywhere in the frame.
- Shrink the mark to 32 px on white and on `#0d1117`.
