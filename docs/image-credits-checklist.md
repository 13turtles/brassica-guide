# Image credits checklist

Goal: fill in `photographer` (and fix `url` for Unsplash) in `src/data/credits.ts`. The /credits page
shows "Photographer to be added" until you do. Delete this file when finished.

## A. Stock photos (20) — need a photographer name

How: open the link, read the photographer's name on the page, copy it into the last column (and tick the box).
For Unsplash, Google Lens usually finds the original page; use that page's URL as `url`.
"Hint" = name found in the file's own EXIF metadata. It is a lead, **not** proof of the Unsplash contributor — verify it.
Pexels blocks automated lookups, which is why this is manual.

| Done | File (`src/assets/photos/`) | Source | Used on | Where to look | Hint | Photographer |
|---|---|---|---|---|---|---|
| ☐ | `recipe-bok-choy-noodle-soup.webp` | Pexels | `/recipes/bok-choy-noodle-soup` | [Pexels page](https://www.pexels.com/photo/35936298/) — name is under "Photo by …" |  | Riandy Saputra  |
| ☐ | `recipe-cabbage-rolls.webp` | Pexels | `/recipes/cabbage-rolls` | [Pexels page](https://www.pexels.com/photo/31550873/) — name is under "Photo by …" |  | Vadim Malitskii |
| ☐ | `recipe-quick-kimchi.webp` | Pexels | `/recipes/quick-kimchi` | [Pexels page](https://www.pexels.com/photo/8954152/) — name is under "Photo by …" |  | makafood |
| ☐ | `recipe-roasted-turnip-soup.webp` | Pexels | `/recipes/roasted-turnip-soup` | [Pexels page](https://www.pexels.com/photo/30893833/) — name is under "Photo by …" |  | Gundula Vogel  |
| ☐ | `recipe-watercress-soup.webp` | Pexels | `/recipes/watercress-soup` | [Pexels page](https://www.pexels.com/photo/19503775/) — name is under "Photo by …" |  | Valeria Boltneva  |
| ☐ | `veg-broccoli.webp` | Pexels | `/vegetables/broccoli`, `/recipes/roasted-broccoli-tahini` | [Pexels page](https://www.pexels.com/photo/30732831/) — name is under "Photo by …" |  | James Collington |
| ☐ | `veg-brussels-sprouts.webp` | Pexels | `/vegetables/brussels-sprouts`, `/recipes/roasted-brussels-sprouts` | [Pexels page](https://www.pexels.com/photo/9444004/) — name is under "Photo by …" |  | KAJU style |
| ☐ | `veg-horseradish.webp` | Pexels | `/vegetables/horseradish`, `/recipes/prepared-horseradish`, `/recipes/horseradish-cream` | [Pexels page](https://www.pexels.com/photo/29546376/) — name is under "Photo by …" |  | Natalia S |
| ☐ | `veg-mustard-greens.webp` | Pexels | `/vegetables/mustard-greens`, `/recipes/braised-mustard-greens` | [Pexels page](https://www.pexels.com/photo/30893230/) — name is under "Photo by …" |  | Matheus Bertelli |
| ☐ | `veg-radishes.webp` | Pexels | `/vegetables/radishes`, `/recipes/pickled-radishes` | [Pexels page](https://www.pexels.com/photo/1257075/) — name is under "Photo by …" |  | Nick Collins |
| ☐ | `veg-turnips.webp` | Pexels | `/vegetables/turnips`, `/recipes/miso-glazed-turnips` | [Pexels page](https://www.pexels.com/photo/11663126/) — name is under "Photo by …" |  | Sabur Ahmed Jishan |
| ☐ | `veg-watercress.webp` | Pexels | `/vegetables/watercress` | [Pexels page](https://www.pexels.com/photo/7195060/) — name is under "Photo by …" |  | SHVETS production |
| ☐ | `recipe-broccoli-stir-fry.webp` | Unsplash | `/recipes/broccoli-stir-fry` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1512058564366-18510be2db19%3Fw%3D800) · [original](https://images.unsplash.com/photo-1512058564366-18510be2db19) — then open the Unsplash page for the name |  |  |
| ☐ | `recipe-radish-salad-dressing.webp` | Unsplash | `/recipes/radish-salad-dressing`, `/recipes/massaged-kale-salad`, `/recipes/arugula-salad-lemon`, `/recipes/mizuna-salad` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1512621776951-a57141f2eefd%3Fw%3D800) · [original](https://images.unsplash.com/photo-1512621776951-a57141f2eefd) — then open the Unsplash page for the name |  |  |
| ☐ | `recipe-shaved-brussels-salad.webp` | Unsplash | `/recipes/shaved-brussels-salad` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1540189549336-e6e99c3679fe%3Fw%3D800) · [original](https://images.unsplash.com/photo-1540189549336-e6e99c3679fe) — then open the Unsplash page for the name |  |  |
| ☐ | `veg-arugula.webp` | Unsplash | `/vegetables/arugula`, `/recipes/arugula-pesto`, `/recipes/watercress-pesto` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1622206151226-18ca2c9ab4a1%3Fw%3D800) · [original](https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1) — then open the Unsplash page for the name |  |  |
| ☐ | `veg-bok-choy.webp` | Unsplash | `/vegetables/bok-choy`, `/recipes/garlic-bok-choy` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1615485290382-441e4d049cb5%3Fw%3D800) · [original](https://images.unsplash.com/photo-1615485290382-441e4d049cb5) — then open the Unsplash page for the name |  |  |
| ☐ | `veg-cabbage.webp` | Unsplash | `/vegetables/cabbage` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1594282486552-05b4d80fbb9f%3Fw%3D800) · [original](https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f) — then open the Unsplash page for the name |  |  |
| ☐ | `veg-cauliflower.webp` | Unsplash | `/vegetables/cauliflower`, `/recipes/roasted-cauliflower-tahini`, `/recipes/cauliflower-steaks` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1568584711075-3d021a7c3ca3%3Fw%3D800) · [original](https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3) — then open the Unsplash page for the name | EXIF artist: ERIC PROUZET |  |
| ☐ | `veg-kale.webp` | Unsplash | `/vegetables/kale`, `/recipes/kale-chips` | [Find via Google Lens](https://lens.google.com/uploadbyurl?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1524179091875-bf99a9a6af57%3Fw%3D800) · [original](https://images.unsplash.com/photo-1524179091875-bf99a9a6af57) — then open the Unsplash page for the name | EXIF artist: Laura Johnston (Laura Grace Photography) |  |

## B. Local images (21) — AI-generated

Every one of these files carries the embedded IPTC marker `DigitalSourceType = trainedAlgorithmicMedia`
(the standard "AI-generated" flag), checked on the original files. `credits.ts` now labels them as
AI-generated illustrations. Nothing to look up — tick to confirm you agree with the label, and decide whether
you want to keep AI images at all (they depict real produce but are not photographs).

| Done | File (`src/assets/`) | Used on |
|---|---|---|
| ☐ | `recipe-braised-collards.webp` | `/recipes/braised-collard-greens` |
| ☐ | `recipe-choy-sum.webp` | `/recipes/choy-sum-garlic-stir-fry` |
| ☐ | `recipe-kai-lan.webp` | `/recipes/kai-lan-oyster-sauce` |
| ☐ | `recipe-kohlrabi-slaw.webp` | `/recipes/kohlrabi-apple-slaw` |
| ☐ | `recipe-komatsuna-ohitashi.webp` | `/recipes/komatsuna-ohitashi` |
| ☐ | `recipe-roasted-romanesco.webp` | `/recipes/roasted-romanesco` |
| ☐ | `recipe-rutabaga-mash.webp` | `/recipes/rutabaga-mash` |
| ☐ | `recipe-tatsoi-salad.webp` | `/recipes/tatsoi-sesame-salad` |
| ☐ | `recipe-wasabi-soba.webp` | `/recipes/wasabi-soba` |
| ☐ | `veg-choy-sum.webp` | `/vegetables/choy-sum` |
| ☐ | `veg-collard-greens.webp` | `/vegetables/collard-greens` |
| ☐ | `veg-daikon.webp` | `/vegetables/daikon` |
| ☐ | `veg-kai-lan.webp` | `/vegetables/kai-lan` |
| ☐ | `veg-kohlrabi.webp` | `/vegetables/kohlrabi` |
| ☐ | `veg-komatsuna.webp` | `/vegetables/komatsuna` |
| ☐ | `veg-mizuna.webp` | `/vegetables/mizuna` |
| ☐ | `veg-napa-cabbage.webp` | `/vegetables/napa-cabbage` |
| ☐ | `veg-romanesco.webp` | `/vegetables/romanesco` |
| ☐ | `veg-rutabaga.webp` | `/vegetables/rutabaga` |
| ☐ | `veg-tatsoi.webp` | `/vegetables/tatsoi` |
| ☐ | `veg-wasabi.webp` | `/vegetables/wasabi` |

## C. Licence reminders
- Pexels and Unsplash licences do not require attribution, but crediting is courteous and is what this page does.
- Do not imply the photographers endorse the site.
- Unsplash/Pexels licences don't allow selling the photos unmodified or building a competing photo library.
