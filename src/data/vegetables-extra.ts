import type { Vegetable } from "./vegetables";
import kohlrabiImg from "@/assets/veg-kohlrabi.jpg";
import romanescoImg from "@/assets/veg-romanesco.jpg";
import wasabiImg from "@/assets/veg-wasabi.jpg";
import mizunaImg from "@/assets/veg-mizuna.jpg";
import tatsoiImg from "@/assets/veg-tatsoi.jpg";
import collardGreensImg from "@/assets/veg-collard-greens.jpg";
import rutabagaImg from "@/assets/veg-rutabaga.jpg";
import kaiLanImg from "@/assets/veg-kai-lan.jpg";
import choySumImg from "@/assets/veg-choy-sum.jpg";
import komatsunaImg from "@/assets/veg-komatsuna.jpg";

export const additionalVegetables: Vegetable[] = [
  {
    slug: "kohlrabi",
    name: "Kohlrabi",
    scientificName: "Brassica oleracea var. gongylodes",
    family: "Brassicaceae",
    origin: "Northern Europe",
    description:
      "A swollen stem — not a root — that eats like the sweetest part of a broccoli stalk crossed with an apple. Crisp raw, silky roasted, and almost impossible to overcook into mush.",
    taste: "Sweet, mild, faintly peppery; less sulphurous than cabbage",
    texture: "Dense and juicy raw; tender and creamy when roasted or braised",
    image: kohlrabiImg,
    benefits: [
      {
        title: "Exceptional vitamin C",
        description:
          "One cup of raw kohlrabi delivers more vitamin C than an orange, supporting immunity and collagen formation.",
      },
      {
        title: "High fibre, low calorie",
        description:
          "Around 5 g of fibre per bulb feeds gut bacteria while keeping the dish light.",
      },
      {
        title: "Potassium for blood pressure",
        description:
          "A useful potassium source, which helps offset dietary sodium and supports healthy blood pressure.",
      },
      {
        title: "Glucosinolates intact when raw",
        description:
          "Eaten raw, kohlrabi delivers its myrosinase enzyme along with the glucosinolates, maximising isothiocyanate formation.",
      },
    ],
    seasonality: {
      northern: [4, 5, 8, 9, 10],
      southern: [10, 11, 2, 3, 4],
      notes: "Two crops a year — a tender spring one and a bigger, sweeter autumn one.",
    },
    varieties: [
      {
        name: "White Vienna",
        region: "Austria / Germany",
        description: "The pale green market standard; tender when picked under 8 cm.",
      },
      {
        name: "Purple Vienna",
        region: "Central Europe",
        description: "Violet skin over white flesh, slightly firmer and later-maturing.",
      },
      {
        name: "Gigante / Superschmelz",
        region: "Switzerland",
        description: "Grows to melon size and still stays tender — a storage variety.",
      },
      {
        name: "Ganth",
        region: "Kashmir, India",
        description: "Cooked with its leaves in monji haakh, a Kashmiri staple.",
      },
      {
        name: "Kolrabi salad stem",
        region: "Vietnam",
        description: "Shredded raw into su hào salads with carrot and fish sauce dressing.",
      },
      {
        name: "Azur Star",
        region: "Netherlands",
        description: "Fast, early purple type prized for spring sowings.",
      },
    ],
    buyingTips:
      "Pick bulbs under 8 cm with fresh, unwilted leaves attached. Larger bulbs can be woody unless they are a giant storage variety.",
    storageTips:
      "Separate leaves from bulbs. Bulbs keep 3–4 weeks in the crisper; use the leaves within days, cooked like kale.",
    cultivationHistory:
      "Described in Europe in the 16th century and bred from the same wild cabbage as broccoli and kale. It spread east to Kashmir and Vietnam, where it became a local staple rather than a curiosity.",
    relatedRecipeSlugs: ["kohlrabi-apple-slaw"],
    tags: ["stem vegetable", "spring", "autumn", "raw-friendly", "global"],
  },
  {
    slug: "romanesco",
    name: "Romanesco",
    scientificName: "Brassica oleracea var. botrytis",
    family: "Brassicaceae",
    origin: "Lazio, Italy",
    description:
      "The fractal brassica: chartreuse spirals of florets, each a smaller copy of the whole head. It cooks like cauliflower but tastes nuttier and holds its shape far better.",
    taste: "Nutty and sweet, milder than cauliflower with no sulphur edge",
    texture: "Firm and crunchy; stays al dente where cauliflower turns soft",
    image: romanescoImg,
    benefits: [
      {
        title: "Vitamin C and K together",
        description:
          "A single serving covers a large share of daily vitamin C plus meaningful vitamin K for bone and clotting function.",
      },
      {
        title: "Carotenoid pigments",
        description:
          "Its green tint comes from chlorophyll and carotenoids that cauliflower lacks entirely.",
      },
      {
        title: "Glucoraphanin source",
        description:
          "Like broccoli, it supplies the precursor to sulforaphane — best preserved by steaming briefly.",
      },
      {
        title: "Gentle on digestion",
        description:
          "Lower in the sulphur compounds that make some brassicas bloating, so it suits sensitive stomachs.",
      },
    ],
    seasonality: {
      northern: [8, 9, 10, 11],
      southern: [2, 3, 4, 5],
      notes: "A true autumn crop; heads tighten and sweeten after the first cool nights.",
    },
    varieties: [
      {
        name: "Natalino",
        region: "Italy",
        description: "The classic late-autumn Roman type with tight, pointed spirals.",
      },
      {
        name: "Veronica",
        region: "Netherlands",
        description: "Uniform hybrid bred for market growers; reliable spiralling.",
      },
      {
        name: "Minaret",
        region: "United States",
        description: "Compact heads with dramatic tall peaks, popular with chefs.",
      },
      {
        name: "Broccolo Romanesco",
        region: "Lazio, Italy",
        description: "The heirloom landrace still sold loose in Roman markets.",
      },
      {
        name: "Puntoverde",
        region: "Italy",
        description: "Later-maturing type that holds in the field through frost.",
      },
      {
        name: "Celio",
        region: "France",
        description: "Early selection grown in Brittany for autumn shipping.",
      },
    ],
    buyingTips:
      "Look for vivid lime-green heads with crisp, tightly packed spirals and no yellowing or black speckling between florets.",
    storageTips:
      "Store whole, unwashed, in a loose bag in the crisper for up to a week. Once cut, the surfaces oxidise quickly — cook within two days.",
    cultivationHistory:
      "Documented around Rome in the 16th century and largely unknown outside Italy until the 1990s, when seed catalogues and chefs made it a global autumn fixture.",
    relatedRecipeSlugs: ["roasted-romanesco"],
    tags: ["flowering head", "autumn", "italian", "global"],
  },
  {
    slug: "wasabi",
    name: "Wasabi",
    scientificName: "Eutrema japonicum",
    family: "Brassicaceae",
    origin: "Mountain stream valleys of Japan",
    description:
      "The rarest brassica on the plate. Real wasabi is a rhizome grown in cold running water, grated to order for a clean, fleeting heat that rises to the nose and vanishes in a minute.",
    taste: "Bright, sinus-clearing heat with a green, sweet finish — no burn on the tongue",
    texture: "Fine, slightly fibrous paste when grated on sharkskin",
    image: wasabiImg,
    benefits: [
      {
        title: "Concentrated isothiocyanates",
        description:
          "The pungency comes from allyl isothiocyanate, the same class of compound studied across the brassica family.",
      },
      {
        title: "Antimicrobial tradition",
        description:
          "Its compounds inhibit some foodborne bacteria — the historical reason it was served alongside raw fish.",
      },
      {
        title: "No fat, no sodium",
        description:
          "Fresh grated rhizome adds intense flavour without salt, unlike most condiments.",
      },
      {
        title: "Leaves and stems are edible too",
        description:
          "Wasabi leaves are pickled or tempura-fried in Japan and carry a milder version of the same heat.",
      },
    ],
    seasonality: {
      northern: [0, 1, 2, 3, 9, 10, 11],
      southern: [3, 4, 5, 6, 7, 8, 9],
      notes: "Harvested year-round from spring-fed beds, but the cool months give the sharpest heat.",
    },
    varieties: [
      {
        name: "Mazuma",
        region: "Shizuoka, Japan",
        description: "Sharp, aromatic cultivar favoured by sushi chefs.",
      },
      {
        name: "Daruma",
        region: "Nagano, Japan",
        description: "Stockier, faster-growing rhizome with milder heat.",
      },
      {
        name: "Sawa wasabi",
        region: "Japan",
        description: "Water-grown in terraced stream beds — the premium method.",
      },
      {
        name: "Oka wasabi",
        region: "Japan",
        description: "Field-grown in soil; smaller and hotter, often used for pastes.",
      },
      {
        name: "Pacific Northwest wasabi",
        region: "Oregon & British Columbia",
        description: "Cool, wet coastal farms now supply fresh rhizome to North America.",
      },
      {
        name: "New Zealand wasabi",
        region: "South Island, New Zealand",
        description: "Southern-hemisphere growers supply the opposite season.",
      },
    ],
    buyingTips:
      "Fresh rhizome should be firm, deep green, and heavy, with no soft brown ends. Most tubed 'wasabi' is horseradish, mustard, and dye — check the label.",
    storageTips:
      "Wrap in a damp cloth in the fridge for up to three weeks. Grate only what you need; the heat peaks a minute after grating and fades within fifteen.",
    cultivationHistory:
      "Cultivated in Japan since at least the 1600s, when Shizuoka growers began terracing spring-fed beds. It remains one of the world's most difficult crops — three years to harvest and intolerant of warm or still water.",
    relatedRecipeSlugs: ["wasabi-soba"],
    tags: ["rhizome", "japanese", "condiment", "global", "rare"],
  },
  {
    slug: "mizuna",
    name: "Mizuna",
    scientificName: "Brassica rapa var. nipposinica",
    family: "Brassicaceae",
    origin: "Japan",
    description:
      "Feathery, deeply serrated leaves on crisp white stems. Mizuna gives salads a gentle mustard lift and wilts into hotpots in seconds without turning slimy.",
    taste: "Lightly peppery and juicy — mustard flavour without the bite",
    texture: "Crisp stems, delicate frilly leaves",
    image: mizunaImg,
    benefits: [
      {
        title: "Vitamin K density",
        description:
          "Like most brassica greens, mizuna is rich in vitamin K1 for bone metabolism and clotting.",
      },
      {
        title: "Folate for cell renewal",
        description:
          "A good raw source of folate, which is heat-sensitive and easily lost in cooked greens.",
      },
      {
        title: "Very high water content",
        description:
          "Hydrating and light, making it easy to eat large volumes of leafy greens in one sitting.",
      },
      {
        title: "Raw glucosinolate delivery",
        description:
          "Because it is usually eaten raw or barely wilted, its myrosinase enzyme survives to convert glucosinolates.",
      },
    ],
    seasonality: {
      northern: [2, 3, 4, 8, 9, 10],
      southern: [8, 9, 10, 2, 3, 4],
      notes: "Cool-season crop; bolts and turns harsh in summer heat.",
    },
    varieties: [
      {
        name: "Kyona",
        region: "Kyoto, Japan",
        description: "The classic pale-stemmed type grown around Kyoto for hotpots.",
      },
      {
        name: "Red Kingdom",
        region: "Japan",
        description: "Purple-veined leaves with a slightly stronger mustard note.",
      },
      {
        name: "Early Mizuna",
        region: "Japan",
        description: "Fast baby-leaf selection cut for salad mixes.",
      },
      {
        name: "Mibuna",
        region: "Kyoto, Japan",
        description: "Sister green with smooth strap leaves instead of frills.",
      },
      {
        name: "Serrata",
        region: "Netherlands",
        description: "European breeding for uniform, heavily cut baby leaves.",
      },
      {
        name: "Waido",
        region: "Japan",
        description: "Broad-leaved type that stands longer before bolting.",
      },
    ],
    buyingTips:
      "Leaves should be perky and bright with no yellow edges. Limp mizuna never fully revives.",
    storageTips:
      "Wrap loosely in a dry cloth inside a bag; keeps 4–5 days. Wash only just before use.",
    cultivationHistory:
      "Grown around Kyoto since at least the 1600s, where it was cultivated in flooded field furrows — the name means 'water greens'. It reached Western salad mixes in the 1990s via Japanese seed exports.",
    relatedRecipeSlugs: ["mizuna-salad"],
    tags: ["leafy green", "spring", "autumn", "japanese", "raw-friendly"],
  },
  {
    slug: "tatsoi",
    name: "Tatsoi",
    scientificName: "Brassica rapa subsp. narinosa",
    family: "Brassicaceae",
    origin: "China",
    description:
      "A flat rosette of spoon-shaped, dark green leaves that hugs the ground. Sweeter and more tender than bok choy, and remarkably cold-hardy — it sweetens under snow.",
    taste: "Mild, sweet, faintly creamy with a light mustard finish",
    texture: "Tender leaves with a succulent, crunchy stem",
    image: tatsoiImg,
    benefits: [
      {
        title: "Calcium in a leafy form",
        description:
          "Notably high in calcium for a green, and lower in oxalate than spinach so more of it is absorbed.",
      },
      {
        title: "Vitamin A carotenoids",
        description:
          "The dark leaves are dense in beta-carotene, which supports vision and skin barrier function.",
      },
      {
        title: "Iron with vitamin C alongside",
        description:
          "Its own vitamin C content helps the body absorb the plant iron in the same leaf.",
      },
      {
        title: "Quick-cooking nutrient retention",
        description:
          "Cooks in under a minute, so heat-sensitive vitamins survive better than in long-braised greens.",
      },
    ],
    seasonality: {
      northern: [2, 3, 8, 9, 10, 11],
      southern: [8, 9, 2, 3, 4, 5],
      notes: "Survives hard frost; flavour improves sharply after cold nights.",
    },
    varieties: [
      {
        name: "Rosette tatsoi",
        region: "China",
        description: "The ground-hugging classic with near-black spoon leaves.",
      },
      {
        name: "Tah Tsai",
        region: "China",
        description: "Upright winter form grown for cut-and-come-again harvests.",
      },
      {
        name: "Yukina Savoy",
        region: "Japan",
        description: "Taller, savoyed relative that stands better in wet weather.",
      },
      {
        name: "Red Tatsoi",
        region: "Japan",
        description: "Purple-tinged selection used raw for colour in salad mixes.",
      },
      {
        name: "Baby tatsoi",
        region: "United States",
        description: "Harvested at 10 cm for mesclun blends.",
      },
      {
        name: "Wa Wa Cai",
        region: "Northern China",
        description: "Cold-frame type grown through Beijing winters.",
      },
    ],
    buyingTips:
      "Choose compact rosettes with glossy, deep green leaves. Yellowing centres mean it has been stored too long.",
    storageTips:
      "Keeps up to a week in a perforated bag. Trim the base and stand stems in a little water to revive.",
    cultivationHistory:
      "Recorded in Chinese agricultural texts for centuries as a winter green sown in autumn. Its extreme frost tolerance made it a standard cold-frame crop, and modern four-season growers adopted it for the same reason.",
    relatedRecipeSlugs: ["tatsoi-sesame-salad"],
    tags: ["leafy green", "winter", "chinese", "frost-hardy"],
  },
  {
    slug: "collard-greens",
    name: "Collard Greens",
    scientificName: "Brassica oleracea var. viridis",
    family: "Brassicaceae",
    origin: "Eastern Mediterranean",
    description:
      "Broad, smooth, blue-green leaves on thick stems — a non-heading cabbage grown for its foliage. Central to the American South, Brazilian couve, and Portuguese caldo verde.",
    taste: "Deep, savoury and mineral; mellows and sweetens with long cooking",
    texture: "Leathery raw; silky and yielding after braising, crisp when sliced fine and flashed",
    image: collardGreensImg,
    benefits: [
      {
        title: "Highest vitamin K of the family",
        description:
          "One cooked cup provides many times the daily reference intake of vitamin K1.",
      },
      {
        title: "Bile acid binding",
        description:
          "Steamed collards bind bile acids in the gut, a mechanism linked to lower cholesterol.",
      },
      {
        title: "Calcium that absorbs well",
        description:
          "Low oxalate content means the calcium in collards is far more bioavailable than spinach's.",
      },
      {
        title: "Fibre for satiety",
        description:
          "Substantial insoluble fibre that slows digestion and supports regularity.",
      },
    ],
    seasonality: {
      northern: [0, 1, 9, 10, 11],
      southern: [3, 4, 5, 6, 7],
      notes: "Sweetest after frost; Southern growers deliberately harvest after the first freeze.",
    },
    varieties: [
      {
        name: "Georgia Southern",
        region: "United States",
        description: "Heirloom with pale, crumpled leaves and classic Southern flavour.",
      },
      {
        name: "Champion",
        region: "United States",
        description: "Compact, very cold-hardy strain bred from Vates.",
      },
      {
        name: "Couve Manteiga",
        region: "Brazil",
        description: "Butter collard sliced into ribbons for feijoada.",
      },
      {
        name: "Couve Galega",
        region: "Portugal",
        description: "Tall Galician cabbage shredded fine for caldo verde.",
      },
      {
        name: "Sukuma Wiki",
        region: "Kenya & Tanzania",
        description: "East African staple stewed daily with tomato and onion.",
      },
      {
        name: "Morris Heading",
        region: "United States",
        description: "Loose-heading type with tender, dark leaves.",
      },
    ],
    buyingTips:
      "Look for firm, unblemished leaves with springy stems. Smaller leaves cook faster and taste less bitter.",
    storageTips:
      "Store unwashed in a bag in the crisper for up to a week. Strip the tough midrib before cooking — or slice it thin and cook it longer.",
    cultivationHistory:
      "One of the oldest cultivated brassicas, eaten by the Greeks and Romans before heading cabbage existed. Carried to the Americas through the transatlantic slave trade, it became foundational to African-American Southern cooking and, in parallel, to Brazilian and East African kitchens.",
    relatedRecipeSlugs: ["braised-collard-greens"],
    tags: ["leafy green", "winter", "southern us", "african", "global"],
  },
  {
    slug: "rutabaga",
    name: "Rutabaga (Swede)",
    scientificName: "Brassica napus var. napobrassica",
    family: "Brassicaceae",
    origin: "Scandinavia",
    description:
      "A cross between turnip and cabbage that became its own crop: dense, golden-fleshed, and sweeter than a turnip. The backbone of Nordic rotmos, Scottish neeps, and Cornish pasties.",
    taste: "Sweet and earthy with a mild cabbage note; caramelises heavily when roasted",
    texture: "Dense and firm raw; smooth and buttery mashed",
    image: rutabagaImg,
    benefits: [
      {
        title: "Slow-release carbohydrate",
        description:
          "More substantial than a turnip but far lighter than potato, with fibre that blunts the glucose response.",
      },
      {
        title: "Vitamin C survives storage",
        description:
          "Unusually for a root, it retains meaningful vitamin C through months of cold storage.",
      },
      {
        title: "Potassium and magnesium",
        description:
          "Supplies both minerals in useful amounts, supporting nerve and muscle function.",
      },
      {
        title: "Glucosinolates in a root crop",
        description:
          "Carries the family's sulphur compounds in a form that stores all winter.",
      },
    ],
    seasonality: {
      northern: [8, 9, 10, 11, 0, 1, 2],
      southern: [2, 3, 4, 5, 6, 7, 8],
      notes: "Stores for months in a cold cellar, so it eats as a winter vegetable well past harvest.",
    },
    varieties: [
      {
        name: "Laurentian",
        region: "Canada",
        description: "The purple-shouldered market standard with fine golden flesh.",
      },
      {
        name: "Kålrot",
        region: "Sweden",
        description: "Nordic selections grown for rotmos and long cellar storage.",
      },
      {
        name: "Neep",
        region: "Scotland",
        description: "Large, strongly flavoured type served mashed with haggis.",
      },
      {
        name: "Gilfeather",
        region: "Vermont, United States",
        description: "White-fleshed heirloom, notably sweet and mild.",
      },
      {
        name: "Wilhelmsburger",
        region: "Germany",
        description: "Old green-topped variety with dense, low-water flesh.",
      },
      {
        name: "Nadmorska",
        region: "Poland",
        description: "Coastal Polish strain grown for winter stews.",
      },
    ],
    buyingTips:
      "Choose heavy roots with smooth, waxed skin and no soft patches. Very large specimens can be woody at the core.",
    storageTips:
      "Keeps 4–6 weeks in the crisper and months in a cold cellar. Peel deeply — the wax and outer layer are both tough.",
    cultivationHistory:
      "First recorded in Scandinavia in the 17th century as a natural cross between turnip and cabbage. It spread as a famine-proof winter crop across Northern Europe and became a fixture of Scottish, Finnish, and Cornish cooking.",
    relatedRecipeSlugs: ["rutabaga-mash"],
    tags: ["root vegetable", "winter", "nordic", "storage crop"],
  },
  {
    slug: "kai-lan",
    name: "Kai-lan (Chinese Broccoli)",
    scientificName: "Brassica oleracea var. alboglabra",
    family: "Brassicaceae",
    origin: "Southern China",
    description:
      "Thick, glossy stems topped with broad leaves and small white flower buds. All of it is eaten, and the stem is the prize — sweet, juicy, and snappy when blanched.",
    taste: "Sweet stems with a pleasantly bitter leaf edge",
    texture: "Crunchy, succulent stalks; soft leaves",
    image: kaiLanImg,
    benefits: [
      {
        title: "Vitamin A powerhouse",
        description:
          "Among the richest brassicas in beta-carotene, thanks to its very dark leaves.",
      },
      {
        title: "Calcium and iron together",
        description:
          "A traditional non-dairy calcium source in Cantonese diets, with iron in the same leaf.",
      },
      {
        title: "Blanching keeps nutrients in",
        description:
          "The standard 60-second blanch loses far less vitamin C than boiling.",
      },
      {
        title: "Glucosinolate-rich buds",
        description:
          "The unopened flower buds concentrate the same compounds that make broccoli notable.",
      },
    ],
    seasonality: {
      northern: [3, 4, 5, 8, 9, 10],
      southern: [9, 10, 11, 2, 3, 4],
      notes: "Grown year-round in subtropical China; cool-season elsewhere.",
    },
    varieties: [
      {
        name: "White Flower Gai Lan",
        region: "Guangdong, China",
        description: "The Cantonese standard with thick stems and white buds.",
      },
      {
        name: "Yellow Flower Gai Lan",
        region: "Southern China",
        description: "Smaller, more tender, with a stronger mustard note.",
      },
      {
        name: "Suiho",
        region: "Japan",
        description: "Slim-stemmed selection harvested young.",
      },
      {
        name: "Green Lance",
        region: "Taiwan",
        description: "Fast hybrid bred for uniform single stalks.",
      },
      {
        name: "Kailaan baby",
        region: "Singapore & Malaysia",
        description: "Whole young plants sold for quick stir-fries.",
      },
      {
        name: "Broccolini parent",
        region: "Japan / United States",
        description: "Crossed with broccoli in the 1990s to create broccolini.",
      },
    ],
    buyingTips:
      "Stems should snap, not bend, and the flower buds should be tight and mostly unopened.",
    storageTips:
      "Wrap in damp paper in a bag; use within 4 days. Split thick stems lengthwise so they cook at the same rate as the leaves.",
    cultivationHistory:
      "Developed in southern China from the same wild cabbage lineage as broccoli, and grown in the Pearl River Delta for centuries. Its 1990s cross with broccoli produced broccolini, now sold worldwide.",
    relatedRecipeSlugs: ["kai-lan-oyster-sauce"],
    tags: ["leafy green", "stem vegetable", "chinese", "global"],
  },
  {
    slug: "choy-sum",
    name: "Choy Sum",
    scientificName: "Brassica rapa var. parachinensis",
    family: "Brassicaceae",
    origin: "Southern China",
    description:
      "Slender green stems with yellow flowers, harvested precisely when the buds open. The fastest brassica in the kitchen — 90 seconds in a wok and it is done.",
    taste: "Sweet and grassy, much milder than kai-lan with no bitterness",
    texture: "Tender, thin stems that stay slightly crisp",
    image: choySumImg,
    benefits: [
      {
        title: "Very fast cooking",
        description:
          "Minimal heat exposure means vitamin C and folate largely survive to the plate.",
      },
      {
        title: "Vitamin K and A",
        description:
          "Supplies both fat-soluble vitamins, best absorbed when stir-fried with a little oil.",
      },
      {
        title: "Low oxalate greens",
        description:
          "Minerals are absorbed more readily than from high-oxalate greens like spinach or chard.",
      },
      {
        title: "Edible flowers",
        description:
          "The yellow blossoms are eaten too, adding a mild honeyed note.",
      },
    ],
    seasonality: {
      northern: [3, 4, 5, 8, 9],
      southern: [9, 10, 11, 2, 3],
      notes: "Sown in succession every two weeks; each planting is picked within 40 days.",
    },
    varieties: [
      {
        name: "Yau Choy Sum",
        region: "Guangdong, China",
        description: "The classic thin-stemmed Cantonese type.",
      },
      {
        name: "Hon Tsai Tai",
        region: "Northern China",
        description: "Purple-stemmed flowering variety with a sweeter stalk.",
      },
      {
        name: "Cai Xin",
        region: "Southern China",
        description: "Mandarin market name; slightly thicker stems.",
      },
      {
        name: "Sawi Bunga",
        region: "Malaysia & Indonesia",
        description: "Grown year-round in the lowland tropics.",
      },
      {
        name: "Autumn Poem",
        region: "Japan",
        description: "Bred for sweet, asparagus-like flowering stems.",
      },
      {
        name: "Sishibar",
        region: "Taiwan",
        description: "Very fast 40-day strain for continuous harvest.",
      },
    ],
    buyingTips:
      "Buy bunches where most flowers are still buds — fully open, faded blossoms mean it is past its peak.",
    storageTips:
      "Highly perishable. Keep in a bag in the crisper and use within 3 days.",
    cultivationHistory:
      "A flowering form of the same species as bok choy and turnip, selected in southern China for its tender bolting stem rather than its leaves or root. It is now the default everyday green across Cantonese and Southeast Asian home cooking.",
    relatedRecipeSlugs: ["choy-sum-garlic-stir-fry"],
    tags: ["leafy green", "flowering head", "chinese", "quick-cooking"],
  },
  {
    slug: "komatsuna",
    name: "Komatsuna",
    scientificName: "Brassica rapa var. perviridis",
    family: "Brassicaceae",
    origin: "Edo (Tokyo), Japan",
    description:
      "Japanese mustard spinach: broad, soft green leaves on pale stems that taste like a sweeter, sturdier spinach with a faint mustard finish. Grows in almost any season.",
    taste: "Mild and sweet with a light mustard edge; no bitterness",
    texture: "Soft leaves, crisp juicy stems that hold up to heat",
    image: komatsunaImg,
    benefits: [
      {
        title: "Calcium above spinach",
        description:
          "Higher in calcium than spinach and, being low in oxalate, far more of it is absorbed.",
      },
      {
        title: "Vitamin C and A",
        description:
          "A dense source of both, notable because it is available fresh through winter in Japan.",
      },
      {
        title: "Iron for plant-based diets",
        description:
          "Useful non-heme iron, best paired with a squeeze of citrus in the same dish.",
      },
      {
        title: "Gentle glucosinolate profile",
        description:
          "Delivers the family's sulphur compounds without the strong flavour that puts people off mustard greens.",
      },
    ],
    seasonality: {
      northern: [2, 3, 4, 8, 9, 10, 11],
      southern: [8, 9, 10, 2, 3, 4, 5],
      notes: "One of the few brassica greens that produces in both cold and mild-warm conditions.",
    },
    varieties: [
      {
        name: "Natsurakuten",
        region: "Japan",
        description: "Summer-tolerant strain that resists bolting in heat.",
      },
      {
        name: "Tendergreen",
        region: "United States",
        description: "Western selection sold as mustard spinach.",
      },
      {
        name: "Red Komatsuna",
        region: "Japan",
        description: "Purple-leaved type used raw in salad mixes.",
      },
      {
        name: "Torasan",
        region: "Japan",
        description: "Cold-frame variety grown through Tokyo winters.",
      },
      {
        name: "Carlton",
        region: "Japan / Netherlands",
        description: "Uniform hybrid for baby-leaf production.",
      },
      {
        name: "Yukina",
        region: "Japan",
        description: "Broader, savoyed cousin often sold alongside it.",
      },
    ],
    buyingTips:
      "Leaves should be upright and unbruised with pale, firm stems. Avoid bunches with yellowing outer leaves.",
    storageTips:
      "Stand stems in water or wrap in damp paper; keeps 5 days. Cook stems 30 seconds before adding the leaves.",
    cultivationHistory:
      "Named after the Komatsugawa district of Edo, where it was grown for the shogun's table in the 18th century. Its tolerance of both frost and heat made it Tokyo's year-round green, and it remains one of Japan's most-grown vegetables.",
    relatedRecipeSlugs: ["komatsuna-ohitashi"],
    tags: ["leafy green", "japanese", "spring", "autumn", "global"],
  },
];
