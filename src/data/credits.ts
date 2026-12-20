/**
 * Image credits shown on /credits.
 *
 * TODO: fill in `photographer` for every entry (and `source` for the local images).
 * Entries with a null photographer render as "to be added".
 */
export interface ImageCredit {
  /** File name in src/assets (without extension). */
  file: string;
  /** Human-readable subject. */
  subject: string;
  photographer: string | null;
  /** Where the image came from, e.g. "Pexels". Null = still to be confirmed. */
  source: string | null;
  /** Link to the original image page, when known. */
  url: string | null;
}

export const imageCredits: ImageCredit[] = [
  {
    file: "photos/veg-turnips",
    subject: "Turnips",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/11663126/",
  },
  {
    file: "photos/veg-radishes",
    subject: "Radishes",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/1257075/",
  },
  {
    file: "photos/veg-broccoli",
    subject: "Broccoli",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/30732831/",
  },
  {
    file: "photos/veg-brussels-sprouts",
    subject: "Brussels sprouts",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/9444004/",
  },
  {
    file: "photos/veg-cabbage",
    subject: "Cabbage",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/veg-cauliflower",
    subject: "Cauliflower",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/veg-kale",
    subject: "Kale",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/veg-arugula",
    subject: "Arugula",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/veg-bok-choy",
    subject: "Bok choy",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/veg-horseradish",
    subject: "Horseradish",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/29546376/",
  },
  {
    file: "photos/veg-watercress",
    subject: "Watercress",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/7195060/",
  },
  {
    file: "photos/veg-mustard-greens",
    subject: "Mustard greens",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/30893230/",
  },
  {
    file: "photos/recipe-roasted-turnip-soup",
    subject: "Roasted turnip soup (recipe)",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/30893833/",
  },
  {
    file: "photos/recipe-radish-salad-dressing",
    subject: "Radish salad dressing (recipe)",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/recipe-broccoli-stir-fry",
    subject: "Broccoli stir fry (recipe)",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/recipe-shaved-brussels-salad",
    subject: "Shaved brussels salad (recipe)",
    photographer: null,
    source: "Unsplash",
    url: "https://unsplash.com/",
  },
  {
    file: "photos/recipe-quick-kimchi",
    subject: "Quick kimchi (recipe)",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/8954152/",
  },
  {
    file: "photos/recipe-cabbage-rolls",
    subject: "Cabbage rolls (recipe)",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/31550873/",
  },
  {
    file: "photos/recipe-bok-choy-noodle-soup",
    subject: "Bok choy noodle soup (recipe)",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/35936298/",
  },
  {
    file: "photos/recipe-watercress-soup",
    subject: "Watercress soup (recipe)",
    photographer: null,
    source: "Pexels",
    url: "https://www.pexels.com/photo/19503775/",
  },
  {
    file: "recipe-braised-collards",
    subject: "Braised collards (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-choy-sum",
    subject: "Choy sum (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-kai-lan",
    subject: "Kai lan (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-kohlrabi-slaw",
    subject: "Kohlrabi slaw (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-komatsuna-ohitashi",
    subject: "Komatsuna ohitashi (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-roasted-romanesco",
    subject: "Roasted romanesco (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-rutabaga-mash",
    subject: "Rutabaga mash (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-tatsoi-salad",
    subject: "Tatsoi salad (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  {
    file: "recipe-wasabi-soba",
    subject: "Wasabi soba (recipe)",
    photographer: null,
    source: null,
    url: null,
  },
  { file: "veg-choy-sum", subject: "Choy sum", photographer: null, source: null, url: null },
  {
    file: "veg-collard-greens",
    subject: "Collard greens",
    photographer: null,
    source: null,
    url: null,
  },
  { file: "veg-daikon", subject: "Daikon", photographer: null, source: null, url: null },
  { file: "veg-kai-lan", subject: "Kai lan", photographer: null, source: null, url: null },
  { file: "veg-kohlrabi", subject: "Kohlrabi", photographer: null, source: null, url: null },
  { file: "veg-komatsuna", subject: "Komatsuna", photographer: null, source: null, url: null },
  { file: "veg-mizuna", subject: "Mizuna", photographer: null, source: null, url: null },
  {
    file: "veg-napa-cabbage",
    subject: "Napa cabbage",
    photographer: null,
    source: null,
    url: null,
  },
  { file: "veg-romanesco", subject: "Romanesco", photographer: null, source: null, url: null },
  { file: "veg-rutabaga", subject: "Rutabaga", photographer: null, source: null, url: null },
  { file: "veg-tatsoi", subject: "Tatsoi", photographer: null, source: null, url: null },
  { file: "veg-wasabi", subject: "Wasabi", photographer: null, source: null, url: null },
];
