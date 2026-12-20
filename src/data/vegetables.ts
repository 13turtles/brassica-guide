import { additionalVegetables } from "./vegetables-extra";
import daikonImage from "@/assets/veg-daikon.jpg";
import napaCabbageImage from "@/assets/veg-napa-cabbage.jpg";

export interface GlobalVariety {
  name: string;
  region: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface Seasonality {
  northern: number[]; // 0 = Jan, 11 = Dec
  southern: number[];
  notes?: string;
}

export interface Vegetable {
  slug: string;
  name: string;
  scientificName: string;
  family: string;
  origin: string;
  description: string;
  taste: string;
  texture: string;
  image: string;
  benefits: Benefit[];
  seasonality: Seasonality;
  varieties: GlobalVariety[];
  buyingTips: string;
  storageTips: string;
  cultivationHistory: string;
  relatedRecipeSlugs: string[];
  tags: string[];
}

const coreVegetables: Vegetable[] = [
  {
    slug: "turnips",
    name: "Turnips",
    scientificName: "Brassica rapa subsp. rapa",
    family: "Brassicaceae",
    origin: "Mediterranean & Central Asia",
    description:
      "A versatile root vegetable with a mild peppery bite. Both the creamy root and tender greens are edible, making it a zero-waste kitchen staple across many cuisines.",
    taste: "Mildly peppery when raw; sweet and earthy when cooked",
    texture: "Crisp and crunchy raw; creamy and tender when braised or roasted",
    image: "https://images.pexels.com/photos/11663126/pexels-photo-11663126.jpeg?auto=compress&cs=tinysrgb&w=800",
    benefits: [
      {
        title: "Rich in glucosinolates",
        description:
          "Turnips contain sulfur-containing compounds that may support the body's natural detoxification pathways.",
      },
      {
        title: "Good source of vitamin C",
        description:
          "A single cup provides a meaningful portion of daily vitamin C, supporting immune function and collagen synthesis.",
      },
      {
        title: "Edible greens",
        description:
          "Turnip greens are even more nutrient-dense than the roots, loaded with vitamins K, A, and folate.",
      },
      {
        title: "Low calorie, high fiber",
        description:
          "Great for adding bulk and satisfaction to meals while supporting digestive health.",
      },
    ],
    seasonality: {
      northern: [9, 10, 11, 0, 1, 2, 3],
      southern: [3, 4, 5, 6, 7, 8, 9],
      notes: "Best after a light frost, which converts starches to sugars.",
    },
    varieties: [
      {
        name: "Purple Top White Globe",
        region: "United States / Europe",
        description: "The classic market turnip with a purple crown and creamy white body.",
      },
      {
        name: "Kabu",
        region: "Japan",
        description: "Small, round, and sweet; often pickled or simmered in miso.",
      },
      {
        name: "Navet",
        region: "France",
        description: "Tender spring turnip, excellent raw with butter and salt.",
      },
      {
        name: "Mooli / Daikon",
        region: "India & East Asia",
        description: "Long white radish-like turnip used in curries, pickles, and stir-fries.",
      },
      {
        name: "Lo Bak",
        region: "China",
        description: "Crisp winter radish-turnip common in soups and preserved dishes.",
      },
      {
        name: "Shalgam",
        region: "South Asia",
        description: "Starchy turnip used in stews, pickles, and winter vegetable curries.",
      },
    ],
    buyingTips:
      "Choose firm, heavy roots without soft spots. Smaller turnips (golf-ball size) tend to be sweeter and less fibrous.",
    storageTips:
      "Remove greens and store roots in a perforated bag in the crisper for up to 2 weeks. Use greens within 2–3 days.",
    cultivationHistory:
      "Turnips have been cultivated for over 4,000 years. They were a staple crop in ancient Rome and a crucial winter food across Europe before the potato arrived from the Americas.",
    relatedRecipeSlugs: ["miso-glazed-turnips", "roasted-turnip-soup"],
    tags: ["root vegetable", "winter", "global", "low-calorie"],
  },
  {
    slug: "radishes",
    name: "Radishes",
    scientificName: "Raphanus sativus",
    family: "Brassicaceae",
    origin: "Southeast Asia",
    description:
      "Fast-growing root vegetables famous for their crisp texture and peppery heat. They range from bite-sized globes to long winter daikon.",
    taste: "Peppery and crisp; milder when young or cooked",
    texture: "Crunchy and juicy raw; soft and mellow when roasted or braised",
    image: "https://images.pexels.com/photos/1257075/pexels-photo-1257075.jpeg?auto=compress&cs=tinysrgb&w=800",
    benefits: [
      {
        title: "Digestive support",
        description:
          "Radishes contain enzymes and fiber that can help support healthy digestion.",
      },
      {
        title: "Hydrating",
        description:
          "High water content makes radishes refreshing and naturally low in calories.",
      },
      {
        title: "Antioxidants",
        description:
          "Red and purple varieties contain anthocyanins, which act as antioxidants.",
      },
      {
        title: "Vitamin C boost",
        description:
          "A crisp addition to salads that contributes to daily vitamin C intake.",
      },
    ],
    seasonality: {
      northern: [4, 5, 6, 7, 8, 9, 10],
      southern: [10, 11, 0, 1, 2, 3, 4],
      notes: "Spring and fall harvests are sweetest; summer heat intensifies pepperiness.",
    },
    varieties: [
      {
        name: "French Breakfast",
        region: "France",
        description: "Elongated red-and-white radish with a mild, buttery flavor.",
      },
      {
        name: "Daikon / Mooli",
        region: "East Asia & India",
        description: "Large white winter radish essential in pickles, curries, and broths.",
      },
      {
        name: "Korean Mu",
        region: "Korea",
        description: "Round white radish used in kimchi and refreshing cold soups.",
      },
      {
        name: "Watermelon Radish",
        region: "China",
        description: "Green skin, magenta center; mild and stunning in salads.",
      },
      {
        name: "Black Spanish",
        region: "Europe",
        description: "Black-skinned, white-fleshed winter radish with bold heat.",
      },
      {
        name: "Red Meat / Xin Li Mei",
        region: "China",
        description: "Green-white exterior with vivid pink interior; sweet and crisp.",
      },
      {
        name: "Ethiopian Radish",
        region: "Ethiopia",
        description: "Large, pungent radish used in stews and as a cooking oil source.",
      },
    ],
    buyingTips:
      "Look for smooth, unblemished skin and fresh green tops. Avoid radishes that feel soft or hollow.",
    storageTips:
      "Store in the refrigerator with greens removed. Keep in a bowl of water to maintain crispness for up to a week.",
    cultivationHistory:
      "Radishes were domesticated in ancient China and Egypt thousands of years ago. They were so valued in Egypt that they were offered to the gods, and in Greece they were used to pay tribute.",
    relatedRecipeSlugs: ["pickled-radishes", "radish-salad-dressing"],
    tags: ["root vegetable", "spring", "global", "quick-growing"],
  },
  {
    slug: "broccoli",
    name: "Broccoli",
    scientificName: "Brassica oleracea var. italica",
    family: "Brassicaceae",
    origin: "Mediterranean",
    description:
      "Tree-like florets packed with fiber, vitamins, and cancer-fighting compounds. Broccoli is one of the most widely studied and consumed Brassicas.",
    taste: "Mildly earthy and slightly bitter when raw; nutty and sweet when roasted",
    texture: "Firm and crisp when raw; tender when steamed or roasted",
    image: "https://images.pexels.com/photos/30732831/pexels-photo-30732831.jpeg?auto=compress&cs=tinysrgb&w=800",
    benefits: [
      {
        title: "Sulforaphane powerhouse",
        description:
          "Broccoli is exceptionally rich in sulforaphane, a compound being studied for its potential cellular-protective effects.",
      },
      {
        title: "High in fiber",
        description:
          "Supports gut health, satiety, and healthy cholesterol levels.",
      },
      {
        title: "Vitamin K & C",
        description:
          "One serving delivers more than a day's worth of vitamins C and K.",
      },
      {
        title: "Folate rich",
        description:
          "Important for DNA synthesis and especially valuable during pregnancy.",
      },
    ],
    seasonality: {
      northern: [9, 10, 11, 0, 1, 2, 3, 4, 5],
      southern: [3, 4, 5, 6, 7, 8, 9, 10, 11],
      notes: "Cool-season crop; sweeter in fall after frost exposure.",
    },
    varieties: [
      {
        name: "Calabrese",
        region: "Italy",
        description: "The classic large-headed broccoli with thick stalks.",
      },
      {
        name: "Tenderstem / Broccolini",
        region: "Japan / Global",
        description: "Long, thin stems with small florets; quick-cooking and sweet.",
      },
      {
        name: "Purple Sprouting",
        region: "UK / Europe",
        description: "Hardy overwintering broccoli with purple florets.",
      },
      {
        name: "Romanesco Broccoli",
        region: "Italy",
        description: "Striking fractal florets with a mild, nutty flavor.",
      },
    ],
    buyingTips:
      "Choose tight, dark green or purple florets with firm stalks. Avoid yellowing flowers or limp stems.",
    storageTips:
      "Refrigerate unwashed in a loose bag for up to 5 days. Steam or roast soon after purchase for best flavor.",
    cultivationHistory:
      "Broccoli was developed from wild cabbage in the Roman Empire, primarily in Italy. It spread through Europe and reached North America with Italian immigrants in the 19th century.",
    relatedRecipeSlugs: ["roasted-broccoli-tahini", "broccoli-stir-fry"],
    tags: ["floret vegetable", "cool-season", "high-fiber"],
  },
  {
    slug: "brussels-sprouts",
    name: "Brussels Sprouts",
    scientificName: "Brassica oleracea var. gemmifera",
    family: "Brassicaceae",
    origin: "Belgium / Mediterranean",
    description:
      "Mini cabbage-like buds that grow along a tall stalk. When roasted, they develop a caramelized, nutty sweetness.",
    taste: "Mildly bitter raw; sweet, nutty, and caramelized when roasted",
    texture: "Dense and crunchy raw; creamy and tender when cooked",
    image: "https://images.pexels.com/photos/9444004/pexels-photo-9444004.jpeg?auto=compress&cs=tinysrgb&w=800",
    benefits: [
      {
        title: "Glucosinolate content",
        description:
          "Brussels sprouts are among the top sources of glucosinolates, which may support detoxification.",
      },
      {
        title: "Vitamin C & K",
        description:
          "Exceptionally high in both vitamins, supporting immunity and bone health.",
      },
      {
        title: "Omega-3 ALA",
        description:
          "One of the few green vegetables with a meaningful amount of plant-based omega-3s.",
      },
      {
        title: "Fiber rich",
        description:
          "Supports digestive regularity and helps maintain steady blood sugar.",
      },
    ],
    seasonality: {
      northern: [9, 10, 11, 0, 1, 2],
      southern: [3, 4, 5, 6, 7, 8],
      notes: "Flavor improves after frost; harvest from autumn through early spring.",
    },
    varieties: [
      {
        name: "Long Island Improved",
        region: "United States",
        description: "Heirloom variety with reliable, compact sprouts.",
      },
      {
        name: "Diablo",
        region: "Europe",
        description: "Disease-resistant hybrid with uniform dark green sprouts.",
      },
      {
        name: "Red Rubine",
        region: "Europe",
        description: "Purple-red sprouts that add color to winter plates.",
      },
    ],
    buyingTips:
      "Pick firm, bright green sprouts of similar size for even cooking. Stalk-fresh sprouts last longest.",
    storageTips:
      "Store unwashed in the refrigerator for up to a week. Trim just before cooking.",
    cultivationHistory:
      "Brussels sprouts were likely first cultivated near Brussels, Belgium, in the 16th century. They became a staple winter vegetable across Northern Europe and North America.",
    relatedRecipeSlugs: ["roasted-brussels-sprouts", "shaved-brussels-salad"],
    tags: ["cool-season", "winter", "high-fiber"],
  },
  {
    slug: "cabbage",
    name: "Cabbage",
    scientificName: "Brassica oleracea var. capitata",
    family: "Brassicaceae",
    origin: "Mediterranean / Europe",
    description:
      "A dense, layered head vegetable that forms the backbone of fermented and cooked dishes worldwide, from kimchi to coleslaw.",
    taste: "Mildly sweet and peppery; becomes sweeter when cooked",
    texture: "Crisp and juicy raw; silky and tender when braised or fermented",
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=800&q=80",
    benefits: [
      {
        title: "Gut-friendly fermented form",
        description:
          "Sauerkraut and kimchi provide probiotics that support digestive health.",
      },
      {
        title: "Vitamin C",
        description:
          "Cabbage contains more vitamin C per calorie than many citrus fruits.",
      },
      {
        title: "Anti-inflammatory compounds",
        description:
          "Red cabbage in particular contains anthocyanins with antioxidant properties.",
      },
      {
        title: "Affordable nutrition",
        description:
          "One of the most cost-effective sources of fiber, vitamins, and minerals.",
      },
    ],
    seasonality: {
      northern: [9, 10, 11, 0, 1, 2, 3, 4, 5],
      southern: [3, 4, 5, 6, 7, 8, 9, 10, 11],
      notes: "Storage varieties keep through winter; fresh spring cabbages are more tender.",
    },
    varieties: [
      {
        name: "Green Cabbage",
        region: "Global",
        description: "The everyday dense-head cabbage for slaws, soups, and stir-fries.",
      },
      {
        name: "Red Cabbage",
        region: "Europe / Americas",
        description: "Vibrant purple leaves that turn red-pink when cooked with acid.",
      },
      {
        name: "Savoy",
        region: "Italy / Europe",
        description: "Crinkled, tender leaves with a mild, sweet flavor.",
      },
      {
        name: "Napa / Chinese Cabbage",
        region: "East Asia",
        description: "Oblong, mild cabbage essential for kimchi and hot pot.",
      },
      {
        name: "Bok Choy",
        region: "China / East Asia",
        description: "Non-heading cabbage with crisp white stems and dark leaves.",
      },
    ],
    buyingTips:
      "Choose heavy, compact heads with no browning or wilting outer leaves. The stem should look fresh, not dry.",
    storageTips:
      "Whole cabbage keeps for weeks in the crisper. Once cut, wrap tightly and use within a few days.",
    cultivationHistory:
      "Cabbage descends from wild mustard plants around the Mediterranean. It became a dietary cornerstone across Europe and Asia, with fermented forms preserving nutrients through harsh winters.",
    relatedRecipeSlugs: ["quick-kimchi", "cabbage-rolls"],
    tags: ["leafy", "fermentation", "global", "winter"],
  },
  {
    slug: "cauliflower",
    name: "Cauliflower",
    scientificName: "Brassica oleracea var. botrytis",
    family: "Brassicaceae",
    origin: "Mediterranean / Asia Minor",
    description:
      "Compact clusters of flower buds that absorb flavors beautifully. Modern varieties include white, purple, orange, and romanesco.",
    taste: "Mild, nutty, and slightly sweet; takes on surrounding flavors",
    texture: "Firm and crumbly raw; creamy and silky when cooked",
    image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=800&q=80",
    benefits: [
      {
        title: "Choline source",
        description:
          "Cauliflower provides choline, important for brain and liver health.",
      },
      {
        title: "Low-carb versatility",
        description:
          "Popular as rice, mash, and pizza-crust substitute for lower-carb diets.",
      },
      {
        title: "Sulforaphane potential",
        description:
          "Contains glucosinolates that may support cellular health.",
      },
      {
        title: "Fiber & B vitamins",
        description:
          "Supports energy metabolism and digestive regularity.",
      },
    ],
    seasonality: {
      northern: [8, 9, 10, 11, 0, 1, 2, 3, 4, 5],
      southern: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      notes: "Available nearly year-round; peak flavor in cool months.",
    },
    varieties: [
      {
        name: "White Cauliflower",
        region: "Global",
        description: "The standard mild, creamy variety.",
      },
      {
        name: "Romanesco",
        region: "Italy",
        description: "Stunning fractal lime-green florets with a nutty taste.",
      },
      {
        name: "Purple Cauliflower",
        region: "Europe / Americas",
        description: "Contains anthocyanins; color fades with cooking.",
      },
      {
        name: "Orange Cauliflower",
        region: "North America",
        description: "Beta-carotene-rich variety with a slightly sweet flavor.",
      },
    ],
    buyingTips:
      "Look for creamy white or brightly colored curds with no dark spots or strong sulfur smell.",
    storageTips:
      "Keep unwashed in the crisper for up to a week. Cook soon if it begins to smell sulfurous.",
    cultivationHistory:
      "Cauliflower was developed from cabbage in the Mediterranean and became popular in Europe by the 16th century. It spread globally through trade and colonial routes.",
    relatedRecipeSlugs: ["roasted-cauliflower-tahini", "cauliflower-steaks"],
    tags: ["floret vegetable", "versatile", "low-carb"],
  },
  {
    slug: "kale",
    name: "Kale",
    scientificName: "Brassica oleracea var. sabellica",
    family: "Brassicaceae",
    origin: "Mediterranean / Europe",
    description:
      "A nutrient-dense leafy green with ruffled or flat leaves. Kale thrives in cool weather and becomes sweeter after frost.",
    taste: "Earthy and slightly bitter; sweeter after frost",
    texture: "Tough and chewy raw; tender when massaged or cooked",
    image: "https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?auto=format&fit=crop&w=800&q=80",
    benefits: [
      {
        title: "Vitamin K superstar",
        description:
          "Kale is one of the best dietary sources of vitamin K, essential for blood clotting and bone health.",
      },
      {
        title: "Lutein & zeaxanthin",
        description:
          "These carotenoids support eye health and may reduce age-related vision decline.",
      },
      {
        title: "Vitamin C & A",
        description:
          "A single cup of raw kale exceeds daily needs for both vitamins.",
      },
      {
        title: "Mineral dense",
        description:
          "Provides calcium, magnesium, potassium, and manganese.",
      },
    ],
    seasonality: {
      northern: [9, 10, 11, 0, 1, 2, 3],
      southern: [3, 4, 5, 6, 7, 8, 9],
      notes: "Frost converts starches to sugars, making winter kale remarkably sweet.",
    },
    varieties: [
      {
        name: "Curly Kale",
        region: "Global",
        description: "Ruffled leaves, robust flavor, excellent for chips and soups.",
      },
      {
        name: "Lacinato / Tuscan / Dinosaur",
        region: "Italy",
        description: "Dark, bumpy leaves with a mild, earthy flavor.",
      },
      {
        name: "Red Russian",
        region: "Siberia / Europe",
        description: "Flat, frilly blue-green leaves with purple stems; very tender.",
      },
      {
        name: "Redbor",
        region: "Europe",
        description: "Deep purple ornamental kale also used in salads.",
      },
    ],
    buyingTips:
      "Choose deeply colored, crisp leaves without yellowing or wilting. Smaller leaves are more tender.",
    storageTips:
      "Wrap in a damp towel and refrigerate for up to a week. Do not wash until ready to use.",
    cultivationHistory:
      "Kale has been grown for over 2,000 years and was a staple across Europe before heading cabbages were developed. It experienced a modern resurgence as a 'superfood.'",
    relatedRecipeSlugs: ["kale-chips", "massaged-kale-salad"],
    tags: ["leafy green", "superfood", "winter"],
  },
  {
    slug: "arugula",
    name: "Arugula / Rocket",
    scientificName: "Eruca vesicaria",
    family: "Brassicaceae",
    origin: "Mediterranean",
    description:
      "A peppery leafy green with delicate, serrated leaves. Arugula adds bite to salads, pizzas, and pestos.",
    taste: "Peppery, nutty, and slightly bitter",
    texture: "Tender and delicate; wilts quickly with heat",
    image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=800&q=80",
    benefits: [
      {
        title: "Nitrate content",
        description:
          "Arugula contains nitrates that may help support healthy blood flow.",
      },
      {
        title: "Vitamin K & folate",
        description:
          "Supports bone health and cell division.",
      },
      {
        title: "Low calorie",
        description:
          "Adds big flavor with minimal calories.",
      },
      {
        title: "Glucosinolates",
        description:
          "Contains the same sulfur compounds as other Brassicas.",
      },
    ],
    seasonality: {
      northern: [4, 5, 6, 9, 10],
      southern: [10, 11, 0, 3, 4],
      notes: "Cool-weather crop; bolts and turns bitter in summer heat.",
    },
    varieties: [
      {
        name: "Wild Rocket",
        region: "Mediterranean",
        description: "Smaller, more intensely peppery leaves.",
      },
      {
        name: "Cultivated Rocket",
        region: "Global",
        description: "Larger, milder leaves common in salad mixes.",
      },
      {
        name: "Wasabi Arugula",
        region: "Japan-inspired hybrid",
        description: "Spicy variety with a horseradish-like kick.",
      },
    ],
    buyingTips:
      "Choose bright, perky leaves with no slime or yellow edges. Smaller leaves are milder.",
    storageTips:
      "Store in a container lined with paper towels for 2–3 days. Wash and dry just before using.",
    cultivationHistory:
      "Arugula was gathered wild in ancient Rome and later cultivated across the Mediterranean. It has long been prized for both its flavor and supposed aphrodisiac qualities.",
    relatedRecipeSlugs: ["arugula-pesto", "arugula-salad-lemon"],
    tags: ["leafy green", "salad", "spring", "fall"],
  },
  {
    slug: "bok-choy",
    name: "Bok Choy",
    scientificName: "Brassica rapa subsp. chinensis",
    family: "Brassicaceae",
    origin: "China",
    description:
      "A non-heading Chinese cabbage with crisp white stalks and dark green leaves. It cooks quickly and pairs beautifully with ginger and garlic.",
    taste: "Mild, slightly sweet, with a subtle mustard note",
    texture: "Crisp stalks and tender leaves; cooks in minutes",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    benefits: [
      {
        title: "Calcium & vitamin K",
        description:
          "Supports bone health with a good mineral profile.",
      },
      {
        title: "Vitamin A & C",
        description:
          "Dark green leaves are rich in antioxidants and immune support.",
      },
      {
        title: "Low calorie, hydrating",
        description:
          "High water content makes it light and refreshing.",
      },
      {
        title: "Quick cooking",
        description:
          "Retains nutrients with minimal cooking time.",
      },
    ],
    seasonality: {
      northern: [3, 4, 5, 8, 9, 10, 11],
      southern: [9, 10, 11, 2, 3, 4, 5],
      notes: "Grows quickly in cool weather; available nearly year-round in many regions.",
    },
    varieties: [
      {
        name: "Shanghai Bok Choy",
        region: "China",
        description: "Pale green stems and spoon-shaped leaves; very tender.",
      },
      {
        name: "Baby Bok Choy",
        region: "East Asia / Global",
        description: "Small, tender heads perfect for steaming or stir-frying whole.",
      },
      {
        name: "Choy Sum",
        region: "China",
        description: "Flowering bok choy prized for its yellow blossoms and sweet stems.",
      },
    ],
    buyingTips:
      "Look for firm white stalks and vibrant green leaves without wilting or yellowing.",
    storageTips:
      "Refrigerate in a perforated bag for up to 5 days. Separate stalks and leaves if cooking at different times.",
    cultivationHistory:
      "Bok choy has been cultivated in China for thousands of years and spread throughout East Asia. It remains a cornerstone of Chinese, Korean, and Southeast Asian cooking.",
    relatedRecipeSlugs: ["garlic-bok-choy", "bok-choy-noodle-soup"],
    tags: ["leafy green", "asian", "quick-cooking"],
  },
  {
    slug: "horseradish",
    name: "Horseradish",
    scientificName: "Armoracia rusticana",
    family: "Brassicaceae",
    origin: "Southeastern Europe / Western Asia",
    description:
      "A pungent root used as a condiment. Its fiery heat comes from volatile compounds released when the root is grated.",
    taste: "Intensely pungent and sinus-clearing; sharp and peppery",
    texture: "Fibrous root; grated into a coarse, juicy paste",
    image: "https://images.pexels.com/photos/29546376/pexels-photo-29546376.jpeg?auto=compress&cs=tinysrgb&w=800",
    benefits: [
      {
        title: "Sinuses & respiratory support",
        description:
          "The sharp compounds can help open nasal passages temporarily.",
      },
      {
        title: "Antimicrobial compounds",
 description:
          "Horseradish contains allyl isothiocyanate, studied for its antimicrobial properties.",
      },
      {
        title: "Vitamin C",
        description:
          "Provides a small but meaningful dose of vitamin C.",
      },
      {
        title: "Digestive stimulant",
        description:
          "Traditionally used to stimulate appetite and digestion.",
      },
    ],
    seasonality: {
      northern: [9, 10, 11, 0, 1, 2, 3, 4],
      southern: [3, 4, 5, 6, 7, 8, 9, 10],
      notes: "Harvested in fall and winter; stores well in the ground or refrigerator.",
    },
    varieties: [
      {
        name: "Common Horseradish",
        region: "Europe / North America",
        description: "The standard large-rooted variety for prepared horseradish sauce.",
      },
      {
        name: "Bohemian Horseradish",
        region: "Eastern Europe",
        description: "Smoother, higher-quality roots with less side branching.",
      },
      {
        name: "Wasabi",
        region: "Japan",
        description: "A related aquatic Brassica with similar pungent heat, often called Japanese horseradish.",
      },
    ],
    buyingTips:
      "Choose firm, unshriveled roots. Fresh horseradish is far more potent than jarred versions.",
    storageTips:
      "Wrap in plastic and refrigerate for up to 2 weeks. Grate only what you need, as heat fades quickly.",
    cultivationHistory:
      "Horseradish has been used medicinally and culinarily since antiquity. It became associated with Passover in Jewish tradition and roast beef in British cuisine.",
    relatedRecipeSlugs: ["prepared-horseradish", "horseradish-cream"],
    tags: ["condiment", "root", "winter", "pungent"],
  },
  {
    slug: "watercress",
    name: "Watercress",
    scientificName: "Nasturtium officinale",
    family: "Brassicaceae",
    origin: "Europe / Asia",
    description:
      "A peppery aquatic green that grows in flowing water. It has been valued since ancient times for its bold flavor and nutrient density.",
    taste: "Peppery, bright, and slightly bitter",
    texture: "Tender stems and small crisp leaves",
    image: "https://images.pexels.com/photos/7195060/pexels-photo-7195060.jpeg?auto=compress&cs=tinysrgb&w=800",
    benefits: [
      {
        title: "Nutrient density",
        description:
          "Watercress consistently ranks among the most nutrient-dense foods per calorie.",
      },
      {
        title: "Vitamin K & C",
        description:
          "Excellent source of both vitamins for bone and immune health.",
      },
      {
        title: "Iodine content",
        description:
          "Grown in water, it can contain trace iodine depending on growing conditions.",
      },
      {
        title: "Antioxidants",
        description:
          "Contains beta-carotene, lutein, and zeaxanthin.",
      },
    ],
    seasonality: {
      northern: [4, 5, 6, 7, 8, 9, 10],
      southern: [10, 11, 0, 1, 2, 3, 4],
      notes: "Available year-round but peaks in spring and early summer.",
    },
    varieties: [
      {
        name: "Common Watercress",
        region: "Europe / Asia / Americas",
        description: "The wild and cultivated aquatic cress found in streams.",
      },
      {
        name: "Land Cress / Upland Cress",
        region: "Europe",
        description: "Soil-grown cress with similar peppery flavor.",
      },
      {
        name: "Garden Cress",
        region: "Global",
        description: "Fast-growing annual cress used as a sprout and salad green.",
      },
    ],
    buyingTips:
      "Choose perky, dark green bunches with no slime or yellowing. Stems should be crisp.",
    storageTips:
      "Stand in a glass of water in the refrigerator and use within 2–3 days.",
    cultivationHistory:
      "Watercress was a staple of Roman soldiers and later became a commercial crop in Europe and North America. It was one of the first leafy greens available in early spring.",
    relatedRecipeSlugs: ["watercress-soup", "watercress-pesto"],
    tags: ["leafy green", "aquatic", "spring", "nutrient-dense"],
  },
  {
    slug: "mustard-greens",
    name: "Mustard Greens",
    scientificName: "Brassica juncea",
    family: "Brassicaceae",
    origin: "Himalayan region / Asia",
    description:
      "Spicy, robust leafy greens that bring heat to Southern US, Indian, Chinese, and African cuisines. Their pungency mellows with cooking.",
    taste: "Peppery and pungent raw; mellow and savory when cooked",
    texture: "Tender leaves with a slight bite; stems can be chewy",
    image: "https://images.pexels.com/photos/30893230/pexels-photo-30893230.jpeg?auto=compress&cs=tinysrgb&w=800",
    benefits: [
      {
        title: "Vitamin K champion",
        description:
          "Mustard greens are extraordinarily high in vitamin K.",
      },
      {
        title: "Vitamin A & C",
        description:
          "Supports immune function, vision, and skin health.",
      },
      {
        title: "Anti-inflammatory potential",
        description:
          "Contains isothiocyanates and flavonoids being studied for inflammation support.",
      },
      {
        title: "Calcium & fiber",
        description:
          "Supports bone health and digestive regularity.",
      },
    ],
    seasonality: {
      northern: [4, 5, 6, 9, 10, 11],
      southern: [10, 11, 0, 3, 4, 5],
      notes: "Cool-weather green; becomes increasingly bitter and tough in heat.",
    },
    varieties: [
      {
        name: "Southern Giant Curled",
        region: "United States",
        description: "Frilly, mild green popular in Southern cooking.",
      },
      {
        name: "Red Giant",
        region: "Asia",
        description: "Purple-tinged leaves with bold mustard flavor.",
      },
      {
        name: "Mizuna",
        region: "Japan",
        description: "Feathery, mild green common in salad mixes and hot pots.",
      },
      {
        name: "Tatsoi",
        region: "China / Japan",
        description: "Spoon-shaped dark leaves with a mild mustard taste.",
      },
    ],
    buyingTips:
      "Choose bright, unwilted leaves. Smaller leaves are more tender and less bitter.",
    storageTips:
      "Wrap in a damp towel and refrigerate for up to 5 days. Cook tough stems longer than leaves.",
    cultivationHistory:
      "Mustard greens originated in the Himalayan foothills and spread across Asia, Africa, and the Americas via trade and the African diaspora. They remain central to soul food and many Asian cuisines.",
    relatedRecipeSlugs: ["braised-mustard-greens", "mizuna-salad"],
    tags: ["leafy green", "spicy", "global", "soul-food"],
  },
  {
    slug: "daikon",
    name: "Daikon",
    scientificName: "Raphanus sativus var. longipinnatus",
    family: "Brassicaceae",
    origin: "East & Southeast Asia",
    description:
      "A long, ivory winter radish that anchors East and South Asian cooking. Mild and juicy raw, it turns silky and broth-sweet when simmered.",
    taste: "Clean and lightly peppery raw; sweet and savoury when braised",
    texture: "Dense and crisp raw; melting and translucent when cooked",
    image: daikonImage,
    benefits: [
      {
        title: "Digestive enzymes",
        description:
          "Grated raw daikon supplies amylase and other enzymes traditionally eaten alongside rich or fried foods.",
      },
      {
        title: "Very low energy density",
        description:
          "Around 18 kcal per 100 g with high water content, so it adds volume and satisfaction to meals for very few calories.",
      },
      {
        title: "Vitamin C and potassium",
        description:
          "A generous serving contributes meaningfully to daily vitamin C and supports normal blood pressure through potassium.",
      },
      {
        title: "Glucosinolate source",
        description:
          "Like other radishes it carries sulphur compounds that support the body's own detoxification enzymes.",
      },
    ],
    seasonality: {
      northern: [8, 9, 10, 11, 0, 1, 2],
      southern: [2, 3, 4, 5, 6, 7, 8],
      notes:
        "Autumn-sown roots harvested through winter are the sweetest; summer daikon runs hotter and woodier.",
    },
    varieties: [
      {
        name: "Aokubi",
        region: "Japan",
        description:
          "The standard green-shouldered daikon, sweet enough to grate raw over grilled fish.",
      },
      {
        name: "Mooli",
        region: "India & Pakistan",
        description:
          "Slimmer and sharper, stuffed into parathas or stirred into dals with its greens.",
      },
      {
        name: "Sakurajima",
        region: "Kagoshima, Japan",
        description:
          "A giant globe daikon that can exceed 10 kg, prized for slow simmering.",
      },
      {
        name: "Lo Bak",
        region: "China",
        description:
          "Crisp and firm, the backbone of turnip cake and long-simmered soups.",
      },
      {
        name: "Củ cải trắng",
        region: "Vietnam",
        description:
          "Julienned with carrot into đồ chua, the pickle that lifts bánh mì.",
      },
      {
        name: "Watermelon radish",
        region: "Northern China",
        description:
          "Green-skinned with a magenta core; sweet and showy in raw salads.",
      },
    ],
    buyingTips:
      "Pick roots that feel heavy and firm along their whole length with taut, unblemished skin. Attached fresh greens are the best freshness signal.",
    storageTips:
      "Cut the greens off immediately, wrap the root in a damp cloth and refrigerate for up to two weeks. Cook the greens within two days.",
    cultivationHistory:
      "Selected from Mediterranean and Asian radishes over two millennia, daikon was recorded in Japan by the 8th century and became a winter staple stored in sand pits, dried into kiriboshi, or fermented into takuan. Migration carried it across South Asia, Vietnam, and now Western markets.",
    relatedRecipeSlugs: ["pickled-radishes"],
    tags: ["root vegetable", "winter", "global", "low-calorie"],
  },
  {
    slug: "napa-cabbage",
    name: "Napa Cabbage",
    scientificName: "Brassica rapa subsp. pekinensis",
    family: "Brassicaceae",
    origin: "Northern China",
    description:
      "A barrel-shaped cabbage with frilled pale leaves and thick, juicy ribs. Tender enough for raw slaws and the essential base for kimchi and hot pot.",
    taste: "Sweet and mild with almost none of the sulphur bite of head cabbage",
    texture: "Crisp ribs and soft ruffled leaves; wilts quickly without going mushy",
    image: napaCabbageImage,
    benefits: [
      {
        title: "Fermentation-friendly fibre",
        description:
          "As kimchi it delivers both fibre and live lactic acid bacteria, a combination linked with gut microbiome diversity.",
      },
      {
        title: "Vitamin C that survives the crock",
        description:
          "Raw and lightly fermented leaves retain much of their vitamin C, unlike long-boiled brassicas.",
      },
      {
        title: "Vitamin K and folate",
        description:
          "The green outer leaves supply vitamin K for bone metabolism and folate for cell renewal.",
      },
      {
        title: "Hydrating and light",
        description:
          "Roughly 95% water, so it bulks out soups and dumpling fillings with very little energy.",
      },
    ],
    seasonality: {
      northern: [8, 9, 10, 11, 0, 1],
      southern: [2, 3, 4, 5, 6, 7],
      notes:
        "A cool-season crop that bolts in heat; autumn heads after the first chill are densest and sweetest.",
    },
    varieties: [
      {
        name: "Baechu",
        region: "Korea",
        description:
          "Tall, tightly packed heads bred specifically for making kimchi.",
      },
      {
        name: "Hakusai",
        region: "Japan",
        description:
          "Sweet and juicy, layered into nabe hot pots and salt-pressed tsukemono.",
      },
      {
        name: "Michihili",
        region: "Northern China",
        description: "Slender, elongated heads with a high leaf-to-rib ratio.",
      },
      {
        name: "Wong Bok",
        region: "Southern China",
        description:
          "Squat and broad, the classic choice for stir-fries and dumpling fillings.",
      },
      {
        name: "Bilko",
        region: "Europe & North America",
        description:
          "A disease-resistant market hybrid that holds well in cold storage.",
      },
      {
        name: "Tokyo Bekana",
        region: "Japan",
        description:
          "A loose-leaf, non-heading form eaten young as a tender salad green.",
      },
    ],
    buyingTips:
      "Look for a heavy, compact head with crisp white ribs and no brown edges or slimy spots where the leaves meet the core.",
    storageTips:
      "Keep whole and unwashed in a perforated bag in the crisper for up to two weeks. Once cut, use within three days.",
    cultivationHistory:
      "A natural cross between pak choi and turnip that stabilised in China's Yangtze delta around the 14th century. It reached Korea in the 19th century, where it displaced radish as the dominant kimchi vegetable, and travelled with Chinese and Japanese migrants to markets worldwide.",
    relatedRecipeSlugs: ["quick-kimchi"],
    tags: ["leafy green", "winter", "global", "fermentation"],
  },
];


export const vegetables: Vegetable[] = [...coreVegetables, ...additionalVegetables];

export function getVegetableBySlug(slug: string): Vegetable | undefined {
  return vegetables.find((v) => v.slug === slug);
}

export function getVegetablesBySlugs(slugs: string[]): Vegetable[] {
  return slugs
    .map((slug) => getVegetableBySlug(slug))
    .filter((v): v is Vegetable => v !== undefined);
}
