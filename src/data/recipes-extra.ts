import type { Recipe } from "./recipes";
import kohlrabiSlawImg from "@/assets/recipe-kohlrabi-slaw.jpg";
import roastedRomanescoImg from "@/assets/recipe-roasted-romanesco.jpg";
import braisedCollardsImg from "@/assets/recipe-braised-collards.jpg";
import rutabagaMashImg from "@/assets/recipe-rutabaga-mash.jpg";
import wasabiSobaImg from "@/assets/recipe-wasabi-soba.jpg";
import tatsoiSaladImg from "@/assets/recipe-tatsoi-salad.jpg";
import kaiLanImg from "@/assets/recipe-kai-lan.jpg";
import choySumImg from "@/assets/recipe-choy-sum.jpg";
import komatsunaImg from "@/assets/recipe-komatsuna-ohitashi.jpg";

export const additionalRecipes: Recipe[] = [
  {
    slug: "kohlrabi-apple-slaw",
    title: "Kohlrabi & Apple Remoulade Slaw",
    description:
      "Crisp matchsticks of raw kohlrabi and tart apple in a mustard remoulade. Eating kohlrabi raw keeps its vitamin C and glucosinolates fully intact.",
    image: kohlrabiSlawImg,
    cuisine: "Central European",
    difficulty: "Easy",
    time: "20 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free", "Raw"],
    ingredients: [
      { amount: "2 medium", item: "kohlrabi bulbs, peeled and julienned" },
      { amount: "1", item: "tart apple, julienned" },
      { amount: "3 tbsp", item: "mayonnaise or thick yoghurt" },
      { amount: "1 tbsp", item: "wholegrain mustard" },
      { amount: "1 tbsp", item: "lemon juice" },
      { amount: "2 tbsp", item: "chopped dill or parsley" },
      { amount: "to taste", item: "salt and black pepper" },
    ],
    steps: [
      {
        instruction:
          "Peel the kohlrabi deeply — the outer layer is fibrous — then cut into fine matchsticks or shred on a box grater.",
      },
      {
        instruction:
          "Toss the apple with lemon juice immediately so it does not brown, then combine with the kohlrabi.",
      },
      {
        instruction:
          "Whisk mayonnaise, mustard, and remaining lemon juice into a dressing and fold through the vegetables.",
      },
      {
        instruction:
          "Season, stir in the herbs, and rest 10 minutes before serving so the flavours settle.",
      },
    ],
    relatedVegetableSlugs: ["kohlrabi"],
    tips: [
      "Salt the kohlrabi for 10 minutes and pat dry if you want an even crunchier slaw.",
      "Save the leaves — they cook exactly like kale.",
    ],
  },
  {
    slug: "roasted-romanesco",
    title: "Roasted Romanesco with Lemon & Chilli",
    description:
      "High heat turns romanesco's spirals nutty and crisp at the edges while the core stays al dente. Anchovy is optional but transformative.",
    image: roastedRomanescoImg,
    cuisine: "Italian",
    difficulty: "Easy",
    time: "35 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Vegan option", "Gluten-free"],
    ingredients: [
      { amount: "1 head", item: "romanesco, broken into florets" },
      { amount: "3 tbsp", item: "olive oil" },
      { amount: "3 cloves", item: "garlic, sliced" },
      { amount: "1 tsp", item: "chilli flakes" },
      { amount: "1", item: "lemon, zest and juice" },
      { amount: "2 tbsp", item: "toasted breadcrumbs or pine nuts" },
      { amount: "to taste", item: "flaky salt" },
    ],
    steps: [
      {
        instruction:
          "Heat the oven to 220°C (425°F). Break the head into florets by hand, following the natural spirals.",
      },
      {
        instruction:
          "Toss with olive oil, salt, and chilli flakes and spread in a single layer — crowding steams instead of roasts.",
      },
      {
        instruction:
          "Roast 20 minutes, scatter over the garlic, and roast 5 minutes more until the edges are deeply browned.",
      },
      {
        instruction:
          "Finish with lemon zest, a squeeze of juice, and the toasted breadcrumbs.",
      },
    ],
    relatedVegetableSlugs: ["romanesco", "cauliflower"],
    tips: ["Steam-blanch 3 minutes first if you want the interior softer than al dente."],
  },
  {
    slug: "braised-collard-greens",
    title: "Slow-Braised Collard Greens",
    description:
      "Southern-style collards cooked down until silky, with a smoky, vinegary pot likker worth drinking. The braising liquid holds the leached nutrients — serve it.",
    image: braisedCollardsImg,
    cuisine: "Southern American",
    difficulty: "Easy",
    time: "1 hr 15 min",
    servings: 6,
    dietaryTags: ["Vegan option", "Gluten-free"],
    ingredients: [
      { amount: "2 large bunches", item: "collard greens, stems removed and leaves sliced" },
      { amount: "1", item: "onion, sliced" },
      { amount: "4 cloves", item: "garlic, smashed" },
      { amount: "1 tsp", item: "smoked paprika" },
      { amount: "4 cups", item: "vegetable or ham stock" },
      { amount: "2 tbsp", item: "apple cider vinegar" },
      { amount: "1 tbsp", item: "olive oil or bacon fat" },
      { amount: "to taste", item: "salt, pepper, and hot sauce" },
    ],
    steps: [
      {
        instruction:
          "Soften the onion in the fat over medium heat for 6–8 minutes, then add the garlic and smoked paprika.",
      },
      {
        instruction:
          "Add the stock and bring to a simmer, then pack in the collards in batches as each one wilts.",
      },
      {
        instruction:
          "Cover and simmer gently for 45–60 minutes, until the leaves are completely tender.",
      },
      {
        instruction:
          "Stir in the vinegar, season hard, and serve the greens with their pot likker spooned over.",
      },
    ],
    relatedVegetableSlugs: ["collard-greens", "kale"],
    tips: [
      "Do not throw away the pot likker — much of the vitamin C and folate ends up in it.",
      "Slice the stems thin and add them 10 minutes before the leaves.",
    ],
  },
  {
    slug: "rutabaga-mash",
    title: "Buttery Rutabaga Mash (Rotmos)",
    description:
      "The Nordic classic: rutabaga simmered with a little potato and carrot, then mashed with butter, white pepper, and a hit of the cooking broth.",
    image: rutabagaMashImg,
    cuisine: "Scandinavian",
    difficulty: "Easy",
    time: "45 min",
    servings: 6,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "1 large", item: "rutabaga, peeled and cubed" },
      { amount: "2 medium", item: "potatoes, peeled and cubed" },
      { amount: "1", item: "carrot, sliced" },
      { amount: "3 tbsp", item: "butter" },
      { amount: "½ tsp", item: "ground white pepper" },
      { amount: "pinch", item: "grated nutmeg" },
      { amount: "to taste", item: "salt" },
    ],
    steps: [
      {
        instruction:
          "Peel the rutabaga deeply, removing the waxed skin and the fibrous layer beneath it.",
      },
      {
        instruction:
          "Simmer rutabaga and carrot in salted water for 15 minutes, then add the potato and cook 15 minutes more until everything is soft.",
      },
      {
        instruction:
          "Drain, reserving a cup of the cooking water, and mash with the butter, white pepper, and nutmeg.",
      },
      {
        instruction:
          "Loosen with the reserved water until creamy and season generously with salt.",
      },
    ],
    relatedVegetableSlugs: ["rutabaga", "turnips"],
    tips: ["Mash by hand — a food processor turns rutabaga gluey."],
  },
  {
    slug: "wasabi-soba",
    title: "Cold Soba with Fresh Wasabi",
    description:
      "Chilled buckwheat noodles with a simple dashi-soy dipping sauce, served with wasabi grated at the table so none of its volatile heat is lost.",
    image: wasabiSobaImg,
    cuisine: "Japanese",
    difficulty: "Easy",
    time: "25 min",
    servings: 2,
    dietaryTags: ["Vegetarian option", "Dairy-free"],
    ingredients: [
      { amount: "200 g", item: "dried soba noodles" },
      { amount: "1 cup", item: "dashi (or kombu stock)" },
      { amount: "3 tbsp", item: "soy sauce" },
      { amount: "2 tbsp", item: "mirin" },
      { amount: "1 knob", item: "fresh wasabi rhizome" },
      { amount: "2", item: "spring onions, thinly sliced" },
      { amount: "1 sheet", item: "nori, shredded" },
    ],
    steps: [
      {
        instruction:
          "Warm the dashi, soy sauce, and mirin together until just simmering, then chill completely.",
      },
      {
        instruction:
          "Boil the soba to the packet time, then rinse under cold running water while rubbing off the surface starch.",
      },
      {
        instruction:
          "Grate the wasabi in a slow circular motion on a fine grater just before serving — the heat peaks about a minute later and fades within fifteen.",
      },
      {
        instruction:
          "Serve the noodles cold with the dipping sauce, wasabi, spring onion, and nori alongside.",
      },
    ],
    relatedVegetableSlugs: ["wasabi"],
    tips: [
      "Never stir wasabi into the sauce in advance; add it to each mouthful instead.",
      "Tubed wasabi is usually horseradish and mustard — fine, but a different condiment.",
    ],
  },
  {
    slug: "tatsoi-sesame-salad",
    title: "Tatsoi Salad with Toasted Sesame Dressing",
    description:
      "Raw tatsoi rosettes with a nutty sesame-soy dressing and citrus. Eaten raw, its calcium and vitamin C both arrive untouched by heat.",
    image: tatsoiSaladImg,
    cuisine: "Japanese-inspired",
    difficulty: "Easy",
    time: "15 min",
    servings: 4,
    dietaryTags: ["Vegan", "Raw", "Dairy-free"],
    ingredients: [
      { amount: "200 g", item: "tatsoi leaves, separated" },
      { amount: "2 tbsp", item: "toasted sesame seeds, roughly ground" },
      { amount: "1 tbsp", item: "soy sauce or tamari" },
      { amount: "1 tbsp", item: "rice vinegar" },
      { amount: "1 tsp", item: "toasted sesame oil" },
      { amount: "1 tsp", item: "maple syrup or mirin" },
      { amount: "1", item: "orange or mandarin, segmented" },
    ],
    steps: [
      {
        instruction:
          "Trim the rosette base and wash the leaves well — soil collects where the stems meet.",
      },
      {
        instruction:
          "Grind most of the sesame seeds in a mortar, then whisk with soy sauce, vinegar, sesame oil, and syrup.",
      },
      {
        instruction:
          "Toss the leaves in the dressing just before serving so they stay crisp.",
      },
      {
        instruction:
          "Top with the citrus segments and the remaining whole sesame seeds.",
      },
    ],
    relatedVegetableSlugs: ["tatsoi", "bok-choy"],
    tips: ["The citrus is not just flavour — its vitamin C boosts absorption of the leaf iron."],
  },
  {
    slug: "kai-lan-oyster-sauce",
    title: "Blanched Kai-lan with Oyster Sauce",
    description:
      "The Cantonese restaurant standard: a 60-second blanch, a glossy sauce, and hot oil poured over garlic at the end. Fast enough to keep the vitamin C in.",
    image: kaiLanImg,
    cuisine: "Cantonese",
    difficulty: "Easy",
    time: "15 min",
    servings: 4,
    dietaryTags: ["Dairy-free", "Vegetarian option"],
    ingredients: [
      { amount: "400 g", item: "kai-lan, thick stems split lengthwise" },
      { amount: "2 tbsp", item: "oyster sauce (or vegetarian mushroom sauce)" },
      { amount: "1 tsp", item: "soy sauce" },
      { amount: "1 tsp", item: "sugar" },
      { amount: "3 cloves", item: "garlic, finely sliced" },
      { amount: "2 tbsp", item: "neutral oil" },
      { amount: "1 tsp", item: "salt and a splash of oil, for the blanching water" },
    ],
    steps: [
      {
        instruction:
          "Bring a wide pan of water to a rolling boil with salt and a splash of oil — the oil keeps the greens glossy.",
      },
      {
        instruction:
          "Blanch the kai-lan for 60–90 seconds, stems first, until the colour turns vivid. Drain well and arrange on a platter.",
      },
      {
        instruction:
          "Warm the oyster sauce, soy sauce, and sugar with a tablespoon of the blanching water and spoon over the greens.",
      },
      {
        instruction:
          "Heat the oil until shimmering, fry the garlic for 15 seconds, and pour the whole thing sizzling over the top.",
      },
    ],
    relatedVegetableSlugs: ["kai-lan", "broccoli"],
    tips: ["Split any stem thicker than a pencil so it cooks in the same time as the leaves."],
  },
  {
    slug: "choy-sum-garlic-stir-fry",
    title: "Garlic Choy Sum Stir-Fry",
    description:
      "Ninety seconds in a hot wok with garlic and a splash of stock. The fastest possible route from bunch to plate, and the one that keeps the most nutrients.",
    image: choySumImg,
    cuisine: "Cantonese",
    difficulty: "Easy",
    time: "10 min",
    servings: 4,
    dietaryTags: ["Vegan", "Gluten-free option", "Dairy-free"],
    ingredients: [
      { amount: "400 g", item: "choy sum, cut into 6 cm lengths" },
      { amount: "4 cloves", item: "garlic, sliced" },
      { amount: "2 tbsp", item: "neutral oil" },
      { amount: "3 tbsp", item: "stock or water" },
      { amount: "1 tbsp", item: "shaoxing wine (optional)" },
      { amount: "1 tsp", item: "soy sauce or tamari" },
      { amount: "pinch", item: "salt and white pepper" },
    ],
    steps: [
      {
        instruction:
          "Separate the stems from the leafy tops — the stems need a 30-second head start.",
      },
      {
        instruction:
          "Heat the wok until smoking, add the oil and garlic, and stir for 10 seconds without letting it colour.",
      },
      {
        instruction:
          "Add the stems, toss hard for 30 seconds, then add the leaves, wine, stock, and soy sauce.",
      },
      {
        instruction:
          "Cover for 30 seconds to steam, then toss once, season, and serve immediately.",
      },
    ],
    relatedVegetableSlugs: ["choy-sum", "bok-choy"],
    tips: ["The oil helps you absorb the vitamin A and K — do not cut it back too far."],
  },
  {
    slug: "komatsuna-ohitashi",
    title: "Komatsuna Ohitashi",
    description:
      "Blanched greens steeped in chilled dashi — the quiet Japanese side dish that lets komatsuna's sweetness and crisp stems speak for themselves.",
    image: komatsunaImg,
    cuisine: "Japanese",
    difficulty: "Easy",
    time: "20 min",
    servings: 4,
    dietaryTags: ["Vegan option", "Gluten-free option", "Dairy-free"],
    ingredients: [
      { amount: "1 bunch", item: "komatsuna" },
      { amount: "1 cup", item: "dashi (or kombu stock for a vegan version)" },
      { amount: "1 tbsp", item: "soy sauce" },
      { amount: "1 tsp", item: "mirin" },
      { amount: "1 tbsp", item: "bonito flakes or toasted sesame seeds" },
      { amount: "as needed", item: "ice water" },
    ],
    steps: [
      {
        instruction:
          "Combine the dashi, soy sauce, and mirin, bring just to a simmer, and chill.",
      },
      {
        instruction:
          "Blanch the komatsuna stems for 30 seconds, then push in the leaves for another 30 seconds.",
      },
      {
        instruction:
          "Plunge into ice water, then squeeze gently into a bundle and cut into 4 cm lengths.",
      },
      {
        instruction:
          "Steep in the chilled dashi for at least 10 minutes and serve topped with bonito flakes or sesame.",
      },
    ],
    relatedVegetableSlugs: ["komatsuna", "mustard-greens"],
    tips: ["Squeeze firmly but not hard — you want the leaves to soak up dashi, not stay watery."],
  },
];
