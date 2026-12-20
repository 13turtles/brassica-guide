export interface PracticalBenefit {
  title: string;
  summary: string;
  detail: string;
  leadVegetables: string[]; // vegetable slugs
}

export interface NutrientProfile {
  name: string;
  alias?: string;
  whatItIs: string;
  whyItMatters: string;
  leadVegetables: string[]; // vegetable slugs
  boostTip: string;
}

export const practicalBenefits: PracticalBenefit[] = [
  {
    title: "Supports digestion",
    summary: "High insoluble fibre keeps things moving and feeds a diverse gut microbiome.",
    detail:
      "A cup of cooked Brassicas typically delivers 3–5 g of fibre, most of it insoluble. Fermentable fractions reach the colon intact, where gut bacteria turn them into short-chain fatty acids that help maintain the intestinal lining. Introduce them gradually if you are not used to high-fibre meals; cooking softens the cell walls and makes them noticeably gentler than raw.",
    leadVegetables: ["brussels-sprouts", "broccoli", "kale"],
  },
  {
    title: "Supports immune function",
    summary: "Exceptional vitamin C density, retained best with short cooking times.",
    detail:
      "Broccoli, kale and Brussels sprouts match or beat oranges for vitamin C per gram, and Brassicas pair it with vitamin A precursors and folate. Vitamin C is water-soluble and heat-sensitive, so steaming, stir-frying, or eating raw preserves far more than boiling; if you do boil, keep the cooking liquid for a soup base.",
    leadVegetables: ["broccoli", "kale", "cabbage"],
  },
  {
    title: "Supports heart health",
    summary: "Fibre, potassium and plant sterols work together on cholesterol and blood pressure.",
    detail:
      "Soluble fibre binds bile acids in the gut, prompting the liver to draw on circulating cholesterol to replace them. Potassium helps counterbalance dietary sodium. Steamed Brassicas bind bile acids more effectively than raw ones, so a lightly steamed side dish is the practical choice here.",
    leadVegetables: ["broccoli", "kale", "mustard-greens"],
  },
  {
    title: "Supports bone health",
    summary: "One of the richest everyday plant sources of vitamin K1 and usable calcium.",
    detail:
      "Vitamin K1 activates osteocalcin, the protein that binds calcium into the bone matrix. Unusually for plants, the calcium in low-oxalate Brassicas such as kale, bok choy and broccoli is well absorbed, considerably better than from spinach. Serve with a little fat, as K1 is fat-soluble.",
    leadVegetables: ["kale", "bok-choy", "cabbage"],
  },
  {
    title: "May help moderate inflammation",
    summary: "Sulphur compounds and flavonoids moderate everyday inflammatory load.",
    detail:
      "Glucosinolate breakdown products, along with kaempferol and quercetin, influence the signalling pathways behind low-grade chronic inflammation in laboratory and animal studies; human evidence is still developing. Regular modest servings across the week matter more than any single large one.",
    leadVegetables: ["broccoli", "watercress", "arugula"],
  },
  {
    title: "Keeps you full on few calories",
    summary: "High water and fibre content with very low energy density.",
    detail:
      "Most Brassicas land between 20 and 50 kcal per 100 g while occupying real volume in the stomach. That combination makes them a useful way to bulk out a plate without displacing protein or adding much energy.",
    leadVegetables: ["cabbage", "cauliflower", "turnips"],
  },
];

export const nutrientProfiles: NutrientProfile[] = [
  {
    name: "Glucosinolates & sulforaphane",
    alias: "The signature Brassica compounds",
    whatItIs:
      "Sulphur-containing glucosinolates sit inert inside the plant cell. When the tissue is damaged by chopping or chewing, the enzyme myrosinase converts them into isothiocyanates, sulforaphane being the most studied.",
    whyItMatters:
      "Isothiocyanates activate the body's Nrf2 pathway, which upregulates its own antioxidant and phase-II detoxification enzymes. This is the mechanism behind most Brassica research.",
    leadVegetables: ["broccoli", "brussels-sprouts", "watercress"],
    boostTip:
      "Chop and then wait 40 minutes before cooking. Myrosinase is destroyed by heat, but much of the sulforaphane it has already produced survives light cooking. Adding raw mustard seed or a few rocket leaves to a cooked dish restores the enzyme.",
  },
  {
    name: "Vitamin C",
    alias: "Ascorbic acid",
    whatItIs:
      "A water-soluble antioxidant vitamin, present in Brassicas at roughly 35–120 mg per 100 g depending on species and freshness (cabbage at the low end, kale and broccoli higher).",
    whyItMatters:
      "Required for collagen synthesis, immune cell function, and the absorption of non-haem iron from the same meal.",
    leadVegetables: ["kale", "broccoli", "cabbage"],
    boostTip:
      "Steam for 4–5 minutes rather than boiling. Boiling can leach more than half the vitamin C into the water.",
  },
  {
    name: "Vitamin K1",
    alias: "Phylloquinone",
    whatItIs:
      "A fat-soluble vitamin concentrated in green leaves; a single serving of kale can exceed several days' reference intake.",
    whyItMatters:
      "Essential for blood clotting and for activating the bone proteins that bind calcium.",
    leadVegetables: ["kale", "mustard-greens", "brussels-sprouts"],
    boostTip:
      "Dress with olive oil or cook with a little fat to improve absorption. Anyone on warfarin should keep intake steady rather than avoiding it.",
  },
  {
    name: "Folate",
    alias: "Vitamin B9",
    whatItIs:
      "A B-vitamin abundant in leafy and flowering Brassicas, named after the Latin folium, meaning leaf.",
    whyItMatters:
      "Central to DNA synthesis and red blood cell formation, and particularly important before and during pregnancy.",
    leadVegetables: ["broccoli", "bok-choy", "mustard-greens"],
    boostTip:
      "Folate degrades with prolonged heat. Quick stir-frying keeps far more of it than a long braise.",
  },
  {
    name: "Dietary fibre",
    whatItIs:
      "A mix of insoluble cellulose from cell walls and soluble pectins, typically 2–4 g per 100 g.",
    whyItMatters:
      "Feeds the gut microbiome, slows glucose absorption, and supports the removal of bile acids.",
    leadVegetables: ["brussels-sprouts", "turnips", "cauliflower"],
    boostTip:
      "Eat the stalks and the greens. Broccoli stems and turnip tops carry as much fibre as the parts usually kept.",
  },
  {
    name: "Carotenoids",
    alias: "Lutein, zeaxanthin, beta-carotene",
    whatItIs:
      "Fat-soluble pigments masked by chlorophyll in green leaves and visible in orange and purple cultivars.",
    whyItMatters:
      "Lutein and zeaxanthin accumulate in the retina and help filter blue light; beta-carotene converts to vitamin A.",
    leadVegetables: ["kale", "mustard-greens", "bok-choy"],
    boostTip:
      "Always pair with fat. Carotenoid absorption from a fat-free salad is a fraction of what it is with a proper dressing.",
  },
];

export const preparationNotes = [
  {
    title: "Chop, then pause",
    body: "Cutting starts the enzymatic reaction that produces sulforaphane. Giving it 40 minutes before heat means the compound survives cooking.",
  },
  {
    title: "Steam over boil",
    body: "Steaming preserves vitamin C and glucosinolates that boiling washes away. If you boil, keep the liquid.",
  },
  {
    title: "Add a raw element",
    body: "A scattering of raw rocket, watercress or mustard seed returns the myrosinase enzyme to an already-cooked dish.",
  },
  {
    title: "Include some fat",
    body: "Vitamin K1 and carotenoids are fat-soluble. Olive oil, butter or sesame oil measurably improve uptake.",
  },
  {
    title: "Ferment for variety",
    body: "Sauerkraut and kimchi keep the fibre and add live cultures, though the heat-free process alters the vitamin profile.",
  },
  {
    title: "Vary the species",
    body: "Each species leans on a different compound. Rotating across roots, leaves and flower heads covers more ground than any single favourite.",
  },
];

export interface HealthFaq {
  question: string;
  answer: string;
}

export const healthFaqs: HealthFaq[] = [
  {
    question: "Which Brassica vegetable is the healthiest?",
    answer:
      "There is no single winner. Kale leads on vitamin K1 and carotenoids, broccoli on sulforaphane and folate, watercress and rocket on nutrient density per calorie, and Brussels sprouts and cabbage on fibre. Rotating across roots, leaves and flower heads covers more ground than eating one favourite every day.",
  },
  {
    question: "Does cooking destroy the nutrients in broccoli and kale?",
    answer:
      "Boiling leaches vitamin C and glucosinolates into the water and deactivates myrosinase, the enzyme needed to form sulforaphane. Steaming for three to five minutes, stir-frying briefly, or chopping and resting the vegetable for around 40 minutes before cooking preserves far more. Fat-soluble vitamin K1 and carotenoids are better absorbed when cooked with oil or butter.",
  },
  {
    question: "How much Brassica should I eat each week?",
    answer:
      "Observational studies often associate roughly three to five servings of cruciferous vegetables per week with better health outcomes, though such studies show association, not proof of cause. A serving is about 80 grams cooked or a generous handful raw. Daily intake is fine for most people, and spreading it across different species is more useful than a single large portion.",
  },
  {
    question: "Do cruciferous vegetables affect the thyroid?",
    answer:
      "Raw Brassicas contain goitrogens that can interfere with iodine uptake, but the amounts in normal dietary portions are not a concern for people with adequate iodine and healthy thyroid function. Cooking substantially reduces goitrogen content. If you have a diagnosed thyroid condition, discuss intake with your clinician.",
  },
  {
    question: "Why do Brassicas cause bloating, and can I avoid it?",
    answer:
      "They contain carbohydrates such as raffinose that humans cannot digest, plus sulphur compounds, so gut bacteria ferment them and produce gas. Introduce them gradually, cook them thoroughly, keep portions moderate, and pair them with warming spices such as cumin, fennel or ginger. Many people find it eases over a few weeks as their gut microbiota adjusts.",
  },
  {
    question: "Are raw Brassicas better than cooked?",
    answer:
      "Neither is universally better. Raw preparations retain vitamin C and the myrosinase enzyme; cooked preparations improve the absorption of carotenoids and vitamin K1 and are gentler on digestion. A mixed approach, such as a cooked dish finished with raw rocket or watercress, captures both.",
  },
];
