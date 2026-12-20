import { additionalRecipes } from "./recipes-extra";
import vegTurnipsPhoto from "@/assets/photos/veg-turnips.webp";
import vegRadishesPhoto from "@/assets/photos/veg-radishes.webp";
import vegBroccoliPhoto from "@/assets/photos/veg-broccoli.webp";
import vegBrusselsSproutsPhoto from "@/assets/photos/veg-brussels-sprouts.webp";
import vegCauliflowerPhoto from "@/assets/photos/veg-cauliflower.webp";
import vegKalePhoto from "@/assets/photos/veg-kale.webp";
import vegArugulaPhoto from "@/assets/photos/veg-arugula.webp";
import vegBokChoyPhoto from "@/assets/photos/veg-bok-choy.webp";
import vegHorseradishPhoto from "@/assets/photos/veg-horseradish.webp";
import vegMustardGreensPhoto from "@/assets/photos/veg-mustard-greens.webp";
import recipeRoastedTurnipSoupPhoto from "@/assets/photos/recipe-roasted-turnip-soup.webp";
import recipeRadishSaladDressingPhoto from "@/assets/photos/recipe-radish-salad-dressing.webp";
import recipeBroccoliStirFryPhoto from "@/assets/photos/recipe-broccoli-stir-fry.webp";
import recipeShavedBrusselsSaladPhoto from "@/assets/photos/recipe-shaved-brussels-salad.webp";
import recipeQuickKimchiPhoto from "@/assets/photos/recipe-quick-kimchi.webp";
import recipeCabbageRollsPhoto from "@/assets/photos/recipe-cabbage-rolls.webp";
import recipeBokChoyNoodleSoupPhoto from "@/assets/photos/recipe-bok-choy-noodle-soup.webp";
import recipeWatercressSoupPhoto from "@/assets/photos/recipe-watercress-soup.webp";

export interface RecipeIngredient {
  amount: string;
  item: string;
}

export interface RecipeStep {
  title?: string;
  instruction: string;
}

export interface Recipe {
  slug: string;
  title: string;
  description: string;
  image: string;
  cuisine: string;
  difficulty: "Easy" | "Medium" | "Advanced";
  time: string;
  servings: number;
  dietaryTags: string[];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  relatedVegetableSlugs: string[];
  tips?: string[];
}

const coreRecipes: Recipe[] = [
  {
    slug: "miso-glazed-turnips",
    title: "Miso-Glazed Turnips",
    description:
      "Japanese-inspired sweet-savory turnips with a glossy miso glaze. Use small kabu or purple-top turnips for the best texture.",
    image: vegTurnipsPhoto,
    cuisine: "Japanese-inspired",
    difficulty: "Easy",
    time: "30 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free option"],
    ingredients: [
      { amount: "1 lb", item: "small turnips, halved or quartered" },
      { amount: "2 tbsp", item: "white miso" },
      { amount: "1 tbsp", item: "mirin" },
      { amount: "1 tbsp", item: "soy sauce or tamari" },
      { amount: "1 tsp", item: "toasted sesame oil" },
      { amount: "1 tbsp", item: "toasted sesame seeds" },
    ],
    steps: [
      {
        instruction:
          "Steam the turnips until just tender, about 10–12 minutes. Reserve ¼ cup of the steaming liquid.",
      },
      {
        instruction:
          "Whisk miso, mirin, soy sauce, sesame oil, and a splash of steaming liquid into a smooth glaze.",
      },
      {
        instruction:
          "Toss turnips in the glaze and roast at 425°F (220°C) for 10 minutes until caramelized.",
      },
      {
        instruction: "Sprinkle with sesame seeds and serve warm.",
      },
    ],
    relatedVegetableSlugs: ["turnips"],
    tips: ["Use white or red miso depending on how sweet or savory you prefer."],
  },
  {
    slug: "roasted-turnip-soup",
    title: "Creamy Roasted Turnip Soup",
    description:
      "A silky, warming soup that highlights the natural sweetness of roasted turnips. Finish with sage oil for an earthy note.",
    image: recipeRoastedTurnipSoupPhoto,
    cuisine: "European",
    difficulty: "Easy",
    time: "50 min",
    servings: 6,
    dietaryTags: ["Vegetarian", "Vegan option"],
    ingredients: [
      { amount: "2 lbs", item: "turnips, peeled and cubed" },
      { amount: "1", item: "large onion, diced" },
      { amount: "3 cloves", item: "garlic" },
      { amount: "4 cups", item: "vegetable broth" },
      { amount: "1 cup", item: "coconut milk or cream" },
      { amount: "2 tbsp", item: "olive oil" },
      { amount: "to taste", item: "salt, pepper, and fresh thyme" },
    ],
    steps: [
      {
        instruction:
          "Toss turnips with olive oil, salt, and pepper. Roast at 400°F (200°C) for 30 minutes until golden.",
      },
      {
        instruction: "Sauté onion and garlic until softened, then add roasted turnips and broth.",
      },
      {
        instruction:
          "Simmer for 10 minutes, then blend until smooth. Stir in coconut milk and adjust seasoning.",
      },
      {
        instruction: "Serve hot with a drizzle of sage oil or crispy croutons.",
      },
    ],
    relatedVegetableSlugs: ["turnips"],
    tips: ["Add a diced potato for extra creaminess without dairy."],
  },
  {
    slug: "pickled-radishes",
    title: "Quick-Pickled Radishes",
    description:
      "A 10-minute pickle that tames radish heat while keeping crunch. Perfect for tacos, salads, and grain bowls.",
    image: vegRadishesPhoto,
    cuisine: "Global",
    difficulty: "Easy",
    time: "10 min + chilling",
    servings: 8,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "1 bunch", item: "radishes, thinly sliced" },
      { amount: "½ cup", item: "rice vinegar" },
      { amount: "1 tbsp", item: "sugar or honey" },
      { amount: "1 tsp", item: "salt" },
      { amount: "1 tsp", item: "black peppercorns" },
      { amount: "optional", item: "fresh dill or coriander seeds" },
    ],
    steps: [
      {
        instruction: "Pack radish slices into a clean jar with peppercorns and herbs.",
      },
      {
        instruction: "Heat vinegar, sugar, salt, and ½ cup water until sugar dissolves.",
      },
      {
        instruction: "Pour hot brine over radishes, cool, then refrigerate for at least 1 hour.",
      },
      {
        instruction: "Store in the refrigerator for up to 2 weeks.",
      },
    ],
    relatedVegetableSlugs: ["radishes", "daikon"],
    tips: ["Use watermelon radishes for a stunning pink pickle."],
  },
  {
    slug: "radish-salad-dressing",
    title: "Radish Top Salad with Lemon-Tahini Dressing",
    description:
      "A zero-waste salad using both radishes and their peppery greens, tossed in a creamy lemon-tahini dressing.",
    image: recipeRadishSaladDressingPhoto,
    cuisine: "Mediterranean-inspired",
    difficulty: "Easy",
    time: "15 min",
    servings: 4,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "1 bunch", item: "radishes with greens" },
      { amount: "2 tbsp", item: "tahini" },
      { amount: "1", item: "lemon, juiced" },
      { amount: "1 tbsp", item: "olive oil" },
      { amount: "1 tsp", item: "maple syrup" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction: "Wash and dry radish greens well. Slice radishes thinly.",
      },
      {
        instruction:
          "Whisk tahini, lemon juice, olive oil, maple syrup, and a splash of water until creamy.",
      },
      {
        instruction: "Toss greens and radishes with dressing just before serving.",
      },
    ],
    relatedVegetableSlugs: ["radishes"],
    tips: ["If radish tops are wilted, revive them in ice water for 10 minutes."],
  },
  {
    slug: "roasted-broccoli-tahini",
    title: "Roasted Broccoli with Tahini and Lemon",
    description:
      "High-heat roasted broccoli with crispy edges, drizzled with a tangy tahini sauce and toasted nuts.",
    image: vegBroccoliPhoto,
    cuisine: "Middle Eastern-inspired",
    difficulty: "Easy",
    time: "25 min",
    servings: 4,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "2 heads", item: "broccoli, cut into florets" },
      { amount: "3 tbsp", item: "olive oil" },
      { amount: "3 tbsp", item: "tahini" },
      { amount: "1", item: "lemon, juiced" },
      { amount: "1 clove", item: "garlic, grated" },
      { amount: "2 tbsp", item: "toasted almonds or pine nuts" },
    ],
    steps: [
      {
        instruction:
          "Toss broccoli with olive oil and salt. Roast at 425°F (220°C) for 20 minutes until deeply browned.",
      },
      {
        instruction: "Whisk tahini, lemon juice, garlic, and 2–3 tablespoons water until pourable.",
      },
      {
        instruction: "Drizzle tahini sauce over warm broccoli and top with toasted nuts.",
      },
    ],
    relatedVegetableSlugs: ["broccoli"],
    tips: ["Don't overcrowd the pan: broccoli needs space to crisp."],
  },
  {
    slug: "broccoli-stir-fry",
    title: "Broccoli and Ginger Stir-Fry",
    description:
      "A fast, fragrant stir-fry that keeps broccoli bright and crisp. Serve over rice or noodles.",
    image: recipeBroccoliStirFryPhoto,
    cuisine: "Chinese-inspired",
    difficulty: "Easy",
    time: "20 min",
    servings: 4,
    dietaryTags: ["Vegan option", "Gluten-free option"],
    ingredients: [
      { amount: "2 heads", item: "broccoli, cut into small florets" },
      { amount: "2 tbsp", item: "vegetable oil" },
      { amount: "1 tbsp", item: "fresh ginger, minced" },
      { amount: "2 cloves", item: "garlic, minced" },
      { amount: "3 tbsp", item: "soy sauce or tamari" },
      { amount: "1 tbsp", item: "rice vinegar" },
      { amount: "1 tsp", item: "sesame oil" },
      { amount: "1 tsp", item: "cornstarch mixed with 2 tbsp water" },
    ],
    steps: [
      {
        instruction:
          "Stir-fry broccoli in hot oil for 3–4 minutes until bright green and just tender.",
      },
      {
        instruction: "Add ginger and garlic; stir-fry for 30 seconds until fragrant.",
      },
      {
        instruction:
          "Add soy sauce, vinegar, sesame oil, and cornstarch slurry. Toss until glossy.",
      },
      {
        instruction: "Serve immediately over steamed rice.",
      },
    ],
    relatedVegetableSlugs: ["broccoli"],
    tips: ["Blanch broccoli first if you prefer it more tender."],
  },
  {
    slug: "roasted-brussels-sprouts",
    title: "Honey-Balsamic Roasted Brussels Sprouts",
    description: "Crispy roasted sprouts with a tangy-sweet glaze and crispy shallots.",
    image: vegBrusselsSproutsPhoto,
    cuisine: "American / European",
    difficulty: "Easy",
    time: "35 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "1.5 lbs", item: "Brussels sprouts, halved" },
      { amount: "2 tbsp", item: "olive oil" },
      { amount: "2 tbsp", item: "balsamic vinegar" },
      { amount: "1 tbsp", item: "honey or maple syrup" },
      { amount: "2", item: "shallots, thinly sliced" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction:
          "Toss sprouts with olive oil, salt, and pepper. Roast cut-side down at 425°F (220°C) for 25 minutes.",
      },
      {
        instruction:
          "Whisk balsamic vinegar and honey together. Drizzle over sprouts in the last 5 minutes.",
      },
      {
        instruction: "Top with crispy fried shallots before serving.",
      },
    ],
    relatedVegetableSlugs: ["brussels-sprouts"],
    tips: ["Cutting them in half helps them caramelize faster."],
  },
  {
    slug: "shaved-brussels-salad",
    title: "Shaved Brussels Sprouts Salad",
    description: "A raw, crunchy salad with apple, parmesan, and a lemon-mustard dressing.",
    image: recipeShavedBrusselsSaladPhoto,
    cuisine: "Mediterranean-inspired",
    difficulty: "Easy",
    time: "15 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "1 lb", item: "Brussels sprouts, shaved" },
      { amount: "1", item: "apple, thinly sliced" },
      { amount: "¼ cup", item: "shaved parmesan" },
      { amount: "2 tbsp", item: "lemon juice" },
      { amount: "1 tbsp", item: "Dijon mustard" },
      { amount: "3 tbsp", item: "olive oil" },
    ],
    steps: [
      {
        instruction: "Shave Brussels sprouts with a mandoline or sharp knife.",
      },
      {
        instruction: "Whisk lemon juice, mustard, and olive oil into a dressing.",
      },
      {
        instruction:
          "Toss sprouts, apple, and parmesan with dressing. Let sit 10 minutes before serving.",
      },
    ],
    relatedVegetableSlugs: ["brussels-sprouts"],
    tips: ["Massage the dressing into the sprouts to soften them slightly."],
  },
  {
    slug: "quick-kimchi",
    title: "Quick Napa Cabbage Kimchi",
    description:
      "A fast, fresh kimchi that ferments lightly in the refrigerator. Perfect for beginners.",
    image: recipeQuickKimchiPhoto,
    cuisine: "Korean-inspired",
    difficulty: "Medium",
    time: "45 min + fermenting",
    servings: 12,
    dietaryTags: ["Vegan option", "Gluten-free option"],
    ingredients: [
      { amount: "2 lbs", item: "napa cabbage, chopped" },
      { amount: "¼ cup", item: "coarse salt" },
      { amount: "1 tbsp", item: "grated ginger" },
      { amount: "4 cloves", item: "garlic, minced" },
      { amount: "2 tbsp", item: "gochugaru (Korean chili flakes)" },
      { amount: "1 tbsp", item: "sugar" },
      { amount: "3 tbsp", item: "fish sauce or soy sauce" },
    ],
    steps: [
      {
        instruction: "Toss cabbage with salt and let it wilt for 30 minutes. Rinse and drain well.",
      },
      {
        instruction: "Mix ginger, garlic, gochugaru, sugar, and fish sauce into a paste.",
      },
      {
        instruction: "Massage paste into cabbage and pack into a clean jar.",
      },
      {
        instruction: "Refrigerate for at least 24 hours before tasting. Keeps for 2–3 weeks.",
      },
    ],
    relatedVegetableSlugs: ["cabbage", "napa-cabbage"],
    tips: ["For vegan kimchi, use soy sauce and a little kelp powder."],
  },
  {
    slug: "cabbage-rolls",
    title: "Stuffed Cabbage Rolls",
    description:
      "Tender cabbage leaves wrapped around a savory filling of rice, herbs, and tomato.",
    image: recipeCabbageRollsPhoto,
    cuisine: "Eastern European",
    difficulty: "Medium",
    time: "90 min",
    servings: 6,
    dietaryTags: ["Vegetarian option", "Gluten-free option"],
    ingredients: [
      { amount: "12 large", item: "cabbage leaves, blanched" },
      { amount: "1 cup", item: "cooked rice" },
      { amount: "1 lb", item: "ground meat or lentils" },
      { amount: "1", item: "onion, diced" },
      { amount: "2 cups", item: "tomato sauce" },
      { amount: "1 tsp", item: "paprika" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction: "Blanch cabbage leaves in boiling water for 2 minutes until pliable.",
      },
      {
        instruction: "Mix rice, meat or lentils, onion, paprika, salt, and pepper.",
      },
      {
        instruction: "Place filling in each leaf, roll tightly, and arrange in a baking dish.",
      },
      {
        instruction: "Cover with tomato sauce and bake at 375°F (190°C) for 45 minutes.",
      },
    ],
    relatedVegetableSlugs: ["cabbage"],
    tips: ["Use savoy cabbage for the most tender rolls."],
  },
  {
    slug: "roasted-cauliflower-tahini",
    title: "Whole Roasted Cauliflower with Tahini",
    description:
      "A dramatic centerpiece: cauliflower roasted whole until golden and served with a spiced tahini drizzle.",
    image: vegCauliflowerPhoto,
    cuisine: "Middle Eastern-inspired",
    difficulty: "Medium",
    time: "60 min",
    servings: 4,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "1", item: "large cauliflower, leaves trimmed" },
      { amount: "3 tbsp", item: "olive oil" },
      { amount: "1 tsp", item: "cumin" },
      { amount: "1 tsp", item: "paprika" },
      { amount: "½ cup", item: "tahini" },
      { amount: "1", item: "lemon, juiced" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction: "Simmer cauliflower in salted water for 10 minutes, then drain.",
      },
      {
        instruction:
          "Rub with oil, cumin, paprika, salt, and pepper. Roast at 425°F (220°C) for 40 minutes.",
      },
      {
        instruction: "Whisk tahini with lemon juice, water, and salt until smooth.",
      },
      {
        instruction: "Drizzle tahini over the roasted cauliflower and serve.",
      },
    ],
    relatedVegetableSlugs: ["cauliflower"],
    tips: ["Score the stem slightly so heat penetrates evenly."],
  },
  {
    slug: "cauliflower-steaks",
    title: "Cauliflower Steaks with Herb Salsa",
    description:
      "Thick cauliflower slabs roasted until caramelized and topped with a bright herb salsa verde.",
    image: vegCauliflowerPhoto,
    cuisine: "Mediterranean-inspired",
    difficulty: "Easy",
    time: "35 min",
    servings: 2,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "1", item: "large cauliflower" },
      { amount: "2 tbsp", item: "olive oil" },
      { amount: "¼ cup", item: "fresh parsley, chopped" },
      { amount: "2 tbsp", item: "capers, chopped" },
      { amount: "1 tbsp", item: "red wine vinegar" },
      { amount: "1 clove", item: "garlic, minced" },
    ],
    steps: [
      {
        instruction: "Slice cauliflower into 1-inch thick steaks, keeping the core intact.",
      },
      {
        instruction:
          "Brush with oil and roast at 425°F (220°C) for 25–30 minutes, flipping halfway.",
      },
      {
        instruction: "Mix parsley, capers, vinegar, garlic, and remaining oil for salsa.",
      },
      {
        instruction: "Spoon salsa over warm cauliflower steaks.",
      },
    ],
    relatedVegetableSlugs: ["cauliflower"],
    tips: ["Save any florets that fall off for a side salad or soup."],
  },
  {
    slug: "kale-chips",
    title: "Crispy Kale Chips",
    description: "A simple, addictive snack: kale leaves baked until shatteringly crisp.",
    image: vegKalePhoto,
    cuisine: "Global",
    difficulty: "Easy",
    time: "20 min",
    servings: 2,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "1 bunch", item: "kale, stems removed" },
      { amount: "1 tbsp", item: "olive oil" },
      { amount: "¼ tsp", item: "salt" },
      { amount: "optional", item: "nutritional yeast or smoked paprika" },
    ],
    steps: [
      {
        instruction: "Wash and thoroughly dry kale leaves: moisture prevents crisping.",
      },
      {
        instruction: "Toss with oil and salt, then spread in a single layer on baking sheets.",
      },
      {
        instruction: "Bake at 300°F (150°C) for 10–15 minutes until crisp but not browned.",
      },
    ],
    relatedVegetableSlugs: ["kale"],
    tips: ["Check frequently; kale chips go from crisp to burnt quickly."],
  },
  {
    slug: "massaged-kale-salad",
    title: "Massaged Kale Salad with Lemon and Parmesan",
    description:
      "A tender kale salad made by massaging the leaves with lemon and olive oil until they soften.",
    image: recipeRadishSaladDressingPhoto,
    cuisine: "Italian-inspired",
    difficulty: "Easy",
    time: "15 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "1 bunch", item: "kale, stems removed and chopped" },
      { amount: "2 tbsp", item: "olive oil" },
      { amount: "1", item: "lemon, juiced" },
      { amount: "¼ cup", item: "shaved parmesan" },
      { amount: "¼ cup", item: "toasted breadcrumbs or nuts" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction:
          "Drizzle kale with oil and lemon juice, then massage for 2–3 minutes until wilted.",
      },
      {
        instruction: "Toss with parmesan, breadcrumbs, salt, and pepper.",
      },
      {
        instruction: "Let sit 10 minutes before serving.",
      },
    ],
    relatedVegetableSlugs: ["kale"],
    tips: ["Lacinato kale works best for this salad."],
  },
  {
    slug: "arugula-pesto",
    title: "Arugula Pesto",
    description:
      "A peppery twist on classic basil pesto. Toss with pasta, spread on toast, or dollop over soups.",
    image: vegArugulaPhoto,
    cuisine: "Italian-inspired",
    difficulty: "Easy",
    time: "10 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "2 cups", item: "arugula" },
      { amount: "½ cup", item: "toasted walnuts or pine nuts" },
      { amount: "½ cup", item: "parmesan, grated" },
      { amount: "1 clove", item: "garlic" },
      { amount: "½ cup", item: "olive oil" },
      { amount: "1", item: "lemon, juiced" },
    ],
    steps: [
      {
        instruction: "Blend arugula, nuts, parmesan, garlic, and lemon juice in a food processor.",
      },
      {
        instruction: "With the motor running, drizzle in olive oil until smooth.",
      },
      {
        instruction: "Season with salt and pepper. Store covered with a layer of oil.",
      },
    ],
    relatedVegetableSlugs: ["arugula"],
    tips: ["Use wild arugula for a more intense peppery kick."],
  },
  {
    slug: "arugula-salad-lemon",
    title: "Arugula Salad with Lemon and Shaved Fennel",
    description: "A bright, simple salad pairing peppery arugula with crisp fennel and citrus.",
    image: recipeRadishSaladDressingPhoto,
    cuisine: "Mediterranean-inspired",
    difficulty: "Easy",
    time: "10 min",
    servings: 4,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "4 cups", item: "arugula" },
      { amount: "1 bulb", item: "fennel, thinly sliced" },
      { amount: "1", item: "orange, segmented" },
      { amount: "2 tbsp", item: "olive oil" },
      { amount: "1 tbsp", item: "lemon juice" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction: "Toss arugula, fennel, and orange segments in a large bowl.",
      },
      {
        instruction: "Whisk olive oil and lemon juice; drizzle over salad.",
      },
      {
        instruction: "Season and serve immediately.",
      },
    ],
    relatedVegetableSlugs: ["arugula"],
    tips: ["Add toasted hazelnuts for extra crunch."],
  },
  {
    slug: "garlic-bok-choy",
    title: "Garlic Bok Choy",
    description:
      "A 10-minute side dish of tender bok choy with fragrant garlic and a light soy glaze.",
    image: vegBokChoyPhoto,
    cuisine: "Chinese-inspired",
    difficulty: "Easy",
    time: "10 min",
    servings: 4,
    dietaryTags: ["Vegan", "Gluten-free option"],
    ingredients: [
      { amount: "1.5 lbs", item: "baby bok choy, halved" },
      { amount: "2 tbsp", item: "vegetable oil" },
      { amount: "4 cloves", item: "garlic, sliced" },
      { amount: "2 tbsp", item: "soy sauce or tamari" },
      { amount: "1 tsp", item: "toasted sesame oil" },
      { amount: "1 tsp", item: "sesame seeds" },
    ],
    steps: [
      {
        instruction: "Sear bok choy cut-side down in hot oil for 2 minutes until browned.",
      },
      {
        instruction: "Add garlic and a splash of water; cover and steam for 2 minutes.",
      },
      {
        instruction: "Drizzle with soy sauce and sesame oil. Top with sesame seeds.",
      },
    ],
    relatedVegetableSlugs: ["bok-choy"],
    tips: ["Cook stalks 1 minute longer than leaves for even texture."],
  },
  {
    slug: "bok-choy-noodle-soup",
    title: "Bok Choy Noodle Soup",
    description: "A comforting broth-based soup with bok choy, noodles, ginger, and scallions.",
    image: recipeBokChoyNoodleSoupPhoto,
    cuisine: "East Asian-inspired",
    difficulty: "Easy",
    time: "25 min",
    servings: 4,
    dietaryTags: ["Vegan option", "Gluten-free option"],
    ingredients: [
      { amount: "4 cups", item: "vegetable or chicken broth" },
      { amount: "2 cups", item: "bok choy, chopped" },
      { amount: "4 oz", item: "rice noodles or ramen" },
      { amount: "1 tbsp", item: "fresh ginger, grated" },
      { amount: "2", item: "scallions, sliced" },
      { amount: "1 tbsp", item: "soy sauce or tamari" },
    ],
    steps: [
      {
        instruction: "Simmer broth with ginger and soy sauce for 10 minutes.",
      },
      {
        instruction: "Cook noodles according to package directions and divide among bowls.",
      },
      {
        instruction: "Add bok choy to broth and simmer 2–3 minutes until tender.",
      },
      {
        instruction: "Ladle broth and greens over noodles; top with scallions.",
      },
    ],
    relatedVegetableSlugs: ["bok-choy"],
    tips: ["Add a soft-boiled egg for a heartier bowl."],
  },
  {
    slug: "prepared-horseradish",
    title: "Prepared Horseradish",
    description: "A fiery condiment made by grating fresh horseradish root with vinegar and salt.",
    image: vegHorseradishPhoto,
    cuisine: "Global",
    difficulty: "Easy",
    time: "10 min",
    servings: 16,
    dietaryTags: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: "1 cup", item: "fresh horseradish root, peeled and grated" },
      { amount: "2 tbsp", item: "white vinegar" },
      { amount: "½ tsp", item: "salt" },
      { amount: "2 tbsp", item: "water" },
    ],
    steps: [
      {
        instruction: "Grate horseradish in a well-ventilated area: the fumes are potent.",
      },
      {
        instruction: "Immediately mix with vinegar, salt, and water to stabilize the heat.",
      },
      {
        instruction: "Store in a jar in the refrigerator for up to 3 weeks.",
      },
    ],
    relatedVegetableSlugs: ["horseradish"],
    tips: ["Add vinegar sooner for milder heat, later for stronger heat."],
  },
  {
    slug: "horseradish-cream",
    title: "Horseradish Cream Sauce",
    description:
      "A classic tangy cream sauce that pairs with roast beef, potatoes, or roasted vegetables.",
    image: vegHorseradishPhoto,
    cuisine: "European",
    difficulty: "Easy",
    time: "5 min",
    servings: 6,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "½ cup", item: "prepared horseradish" },
      { amount: "1 cup", item: "crème fraîche or sour cream" },
      { amount: "1 tbsp", item: "Dijon mustard" },
      { amount: "1 tbsp", item: "lemon juice" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction: "Stir all ingredients together in a bowl.",
      },
      {
        instruction: "Adjust heat with more horseradish or cream to taste.",
      },
      {
        instruction: "Chill for 30 minutes before serving.",
      },
    ],
    relatedVegetableSlugs: ["horseradish"],
    tips: ["Make ahead: the flavor improves after a few hours."],
  },
  {
    slug: "watercress-soup",
    title: "Watercress and Potato Soup",
    description:
      "A classic British spring soup: creamy potato base with bright, peppery watercress.",
    image: recipeWatercressSoupPhoto,
    cuisine: "British",
    difficulty: "Easy",
    time: "35 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "2 bunches", item: "watercress, tough stems removed" },
      { amount: "2", item: "potatoes, diced" },
      { amount: "1", item: "onion, diced" },
      { amount: "4 cups", item: "vegetable broth" },
      { amount: "½ cup", item: "cream or coconut milk" },
      { amount: "to taste", item: "salt and pepper" },
    ],
    steps: [
      {
        instruction:
          "Sauté onion until soft, then add potatoes and broth. Simmer until potatoes are tender.",
      },
      {
        instruction: "Add watercress and simmer 2 minutes. Blend until smooth.",
      },
      {
        instruction: "Stir in cream and season. Serve with crusty bread.",
      },
    ],
    relatedVegetableSlugs: ["watercress"],
    tips: ["Add watercress at the end to preserve its bright color."],
  },
  {
    slug: "watercress-pesto",
    title: "Watercress Pesto",
    description:
      "A peppery, nutrient-dense pesto that's excellent on pasta, eggs, or grilled fish.",
    image: vegArugulaPhoto,
    cuisine: "Mediterranean-inspired",
    difficulty: "Easy",
    time: "10 min",
    servings: 4,
    dietaryTags: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: "2 cups", item: "watercress" },
      { amount: "½ cup", item: "toasted almonds" },
      { amount: "½ cup", item: "parmesan, grated" },
      { amount: "1 clove", item: "garlic" },
      { amount: "½ cup", item: "olive oil" },
      { amount: "1", item: "lemon, juiced" },
    ],
    steps: [
      {
        instruction: "Blend watercress, almonds, parmesan, garlic, and lemon juice.",
      },
      {
        instruction: "Drizzle in olive oil while blending until smooth.",
      },
      {
        instruction: "Season and toss with pasta or spread on toast.",
      },
    ],
    relatedVegetableSlugs: ["watercress"],
    tips: ["Use within 3 days for the freshest flavor."],
  },
  {
    slug: "braised-mustard-greens",
    title: "Braised Mustard Greens with Garlic",
    description:
      "Slow-braised greens that turn tender and savory, mellowing their natural peppery bite.",
    image: vegMustardGreensPhoto,
    cuisine: "Southern US / Global",
    difficulty: "Easy",
    time: "45 min",
    servings: 4,
    dietaryTags: ["Vegan option", "Gluten-free"],
    ingredients: [
      { amount: "2 bunches", item: "mustard greens, washed and chopped" },
      { amount: "2 tbsp", item: "olive oil or bacon fat" },
      { amount: "1", item: "onion, diced" },
      { amount: "4 cloves", item: "garlic, sliced" },
      { amount: "1 cup", item: "vegetable or chicken broth" },
      { amount: "1 tbsp", item: "apple cider vinegar" },
      { amount: "to taste", item: "salt, pepper, and red pepper flakes" },
    ],
    steps: [
      {
        instruction: "Sauté onion in oil until softened. Add garlic and red pepper flakes.",
      },
      {
        instruction: "Add greens and broth. Cover and simmer 30–40 minutes until tender.",
      },
      {
        instruction: "Stir in vinegar and adjust seasoning before serving.",
      },
    ],
    relatedVegetableSlugs: ["mustard-greens"],
    tips: ["Add a smoked ham hock for traditional Southern flavor."],
  },
  {
    slug: "mizuna-salad",
    title: "Mizuna Salad with Ginger Miso Dressing",
    description: "A delicate Japanese mustard green salad with a creamy ginger-miso dressing.",
    image: recipeRadishSaladDressingPhoto,
    cuisine: "Japanese-inspired",
    difficulty: "Easy",
    time: "10 min",
    servings: 4,
    dietaryTags: ["Vegan", "Gluten-free option"],
    ingredients: [
      { amount: "4 cups", item: "mizuna" },
      { amount: "1 tbsp", item: "white miso" },
      { amount: "1 tbsp", item: "rice vinegar" },
      { amount: "1 tsp", item: "fresh ginger, grated" },
      { amount: "2 tbsp", item: "toasted sesame oil" },
      { amount: "1 tsp", item: "toasted sesame seeds" },
    ],
    steps: [
      {
        instruction: "Whisk miso, rice vinegar, ginger, and sesame oil with 1 tablespoon water.",
      },
      {
        instruction: "Toss mizuna with dressing just before serving.",
      },
      {
        instruction: "Sprinkle with sesame seeds.",
      },
    ],
    relatedVegetableSlugs: ["mizuna", "mustard-greens"],
    tips: ["Add shredded daikon or radish for extra crunch."],
  },
];

export const recipes: Recipe[] = [...coreRecipes, ...additionalRecipes];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug);
}

export function getRecipesByVegetableSlug(vegetableSlug: string): Recipe[] {
  return recipes.filter((r) => r.relatedVegetableSlugs.includes(vegetableSlug));
}

/** Hands-on minutes from a time label: "1 hr 15 min" -> 75, "45 min + fermenting" -> 45. */
export function recipeMinutes(recipe: Recipe): number {
  const hours = /(\d+)\s*hr/.exec(recipe.time)?.[1];
  const minutes = /(\d+)\s*min/.exec(recipe.time)?.[1];
  return Number(hours ?? 0) * 60 + Number(minutes ?? 0);
}

/** Display cuisine: merges "-inspired" and near-duplicate labels so the filter stays short. */
export function cuisineGroup(recipe: Recipe): string {
  const c = recipe.cuisine.replace(/-inspired$/, "");
  if (c === "Cantonese") return "Chinese";
  if (c.startsWith("Southern")) return "Southern American";
  if (c === "American / European") return "European";
  return c;
}
