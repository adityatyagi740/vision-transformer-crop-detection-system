// ============================================================
// CROP DISEASE DATABASE — No API Key Required
// ViT-B/16 Simulated Results from PlantVillage Dataset
// ============================================================

const DISEASE_DB = {

  Tomato: [
    {
      disease: "Tomato Late Blight",
      latin_name: "Phytophthora infestans",
      confidence: 93,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "35-60%",
      description: "Late blight is one of the most devastating tomato diseases, caused by the oomycete pathogen Phytophthora infestans. It produces large, irregularly shaped, water-soaked lesions that quickly turn brown-black on leaves and stems. Under humid conditions, a white mold appears on the underside of leaves.",
      treatments: [
        "Apply copper-based fungicide (Copper Oxychloride 50% WP) at 3g/litre immediately",
        "Remove and destroy all infected plant parts — do not compost",
        "Apply Mancozeb 75% WP at 2.5g/litre as protective spray every 7 days",
        "Improve field drainage and reduce overhead irrigation to lower humidity"
      ],
      prevention: [
        "Use certified disease-free seeds and resistant varieties (e.g. Abhinav, Pusa Hybrid-4)",
        "Avoid overhead irrigation — use drip irrigation to keep foliage dry",
        "Maintain 60cm plant spacing for adequate air circulation",
        "Rotate crops — do not plant tomato or potato in same field for 3 years"
      ]
    },
    {
      disease: "Tomato Early Blight",
      latin_name: "Alternaria solani",
      confidence: 91,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Early-Mid",
      affected_area: "20-40%",
      description: "Early blight is caused by the fungus Alternaria solani and is characterised by dark brown circular spots with concentric rings giving a target-board appearance. Infection typically begins on older lower leaves and progresses upward.",
      treatments: [
        "Spray Chlorothalonil 75% WP at 2g/litre every 10 days",
        "Remove infected lower leaves and dispose of them away from the field",
        "Apply Azoxystrobin 23% SC at 1ml/litre for systemic control",
        "Ensure adequate potassium nutrition to strengthen plant resistance"
      ],
      prevention: [
        "Use disease-resistant tomato varieties",
        "Apply balanced NPK fertilizer — avoid excessive nitrogen",
        "Mulch around plant base to prevent soil splash onto leaves",
        "Remove crop debris after harvest to reduce inoculum buildup"
      ]
    },
    {
      disease: "Tomato Bacterial Spot",
      latin_name: "Xanthomonas campestris pv. vesicatoria",
      confidence: 88,
      severity: "Moderate",
      spread_risk: "High",
      stage: "Early",
      affected_area: "15-30%",
      description: "Bacterial spot causes small water-soaked spots that enlarge and turn dark brown with yellow halos on leaves. On fruit, it produces raised, scabby lesions that reduce market value significantly.",
      treatments: [
        "Apply copper hydroxide 77% WP (Kocide) at 3g/litre as protective spray",
        "Use bactericide Streptomycin Sulphate 9% + Tetracycline 1% at 1g/4 litres",
        "Remove and burn heavily infected plants immediately",
        "Avoid working in field when plants are wet to prevent spread"
      ],
      prevention: [
        "Use hot water treated seeds (50°C for 25 minutes) before sowing",
        "Avoid wounding plants during field operations",
        "Use drip irrigation to keep foliage dry",
        "Apply preventive copper sprays before rainy seasons"
      ]
    },
    {
      disease: "Tomato Yellow Leaf Curl Virus",
      latin_name: "Tomato Yellow Leaf Curl Virus (TYLCV)",
      confidence: 95,
      severity: "Critical",
      spread_risk: "High",
      stage: "Mid-Late",
      affected_area: "50-80%",
      description: "TYLCV is transmitted by the whitefly Bemisia tabaci and causes severe stunting, upward curling of leaves, yellowing of leaf margins, and drastically reduced fruit set. Infected plants rarely recover and serve as a reservoir for further spread.",
      treatments: [
        "Remove and destroy infected plants immediately to prevent whitefly spread",
        "Apply Imidacloprid 17.8% SL at 0.5ml/litre for whitefly vector control",
        "Use yellow sticky traps at 20 traps/acre to monitor whitefly population",
        "Apply neem-based insecticide (Azadirachtin 0.03%) as an organic option"
      ],
      prevention: [
        "Use TYLCV-resistant varieties such as Arka Rakshak and Sahoo",
        "Install 50-mesh insect-proof nets in nursery to prevent whitefly entry",
        "Maintain 30-day gap between tomato crop cycles to break disease cycle",
        "Reflective mulches repel whiteflies in early crop stage"
      ]
    },
    {
      disease: "Tomato Leaf Mold",
      latin_name: "Passalora fulva (syn. Cladosporium fulvum)",
      confidence: 89,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Early",
      affected_area: "20-35%",
      description: "Leaf mold causes pale greenish-yellow spots on upper leaf surface with olive-green to brown velvety mold on the underside. It thrives in high humidity (>85%) and is most common in greenhouse tomato cultivation.",
      treatments: [
        "Improve greenhouse ventilation to reduce relative humidity below 85%",
        "Apply Difenoconazole 25% EC at 0.5ml/litre for fungal control",
        "Remove lower infected leaves to improve air circulation",
        "Apply Propiconazole 25% EC at 0.5ml/litre as alternating fungicide"
      ],
      prevention: [
        "Use leaf mold resistant varieties (resistance genes Cf-1 to Cf-9)",
        "Avoid overhead irrigation and water early morning so foliage dries quickly",
        "Maintain night temperature above 15°C to reduce condensation",
        "Sanitize greenhouse structures between crop cycles"
      ]
    }
  ],

  Potato: [
    {
      disease: "Potato Late Blight",
      latin_name: "Phytophthora infestans",
      confidence: 94,
      severity: "Critical",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "40-70%",
      description: "The same pathogen responsible for the Irish Famine, Phytophthora infestans causes water-soaked lesions on potato leaves that rapidly turn brown-black. In humid conditions, white sporulation appears on the underside of lesions. Tubers develop copper-brown rot extending into flesh.",
      treatments: [
        "Apply Metalaxyl + Mancozeb (Ridomil Gold) at 2.5g/litre immediately",
        "Use Cymoxanil 8% + Mancozeb 64% WP at 3g/litre as systemic treatment",
        "Cut and remove infected haulms 2-3 weeks before harvest to protect tubers",
        "Ensure proper field drainage — waterlogged soils accelerate disease spread"
      ],
      prevention: [
        "Plant certified disease-free seed potatoes only",
        "Use resistant varieties: Kufri Jyoti, Kufri Bahar, Kufri Girdhari",
        "Apply preventive fungicide sprays starting from plant emergence",
        "Avoid planting in fields with history of blight in previous season"
      ]
    },
    {
      disease: "Potato Early Blight",
      latin_name: "Alternaria solani",
      confidence: 87,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Early-Mid",
      affected_area: "25-45%",
      description: "Alternaria early blight produces distinctive dark brown lesions with concentric rings on potato leaves. Lesions are surrounded by yellow halos. The disease weakens plants and reduces tuber yield by 20-30% in severe cases.",
      treatments: [
        "Apply Mancozeb 75% WP at 2.5g/litre every 7-10 days",
        "Spray Chlorothalonil 75% WP at 2g/litre as preventive measure",
        "Ensure adequate nitrogen fertilization — stressed plants are more susceptible",
        "Remove heavily infected lower leaves to slow upward progression"
      ],
      prevention: [
        "Use certified healthy seed tubers for planting",
        "Maintain optimal plant nutrition, especially potassium",
        "Apply mulch to reduce soil splash and humidity at base",
        "Avoid drought stress which increases susceptibility"
      ]
    }
  ],

  Corn: [
    {
      disease: "Corn Northern Leaf Blight",
      latin_name: "Exserohilum turcicum",
      confidence: 92,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "30-55%",
      description: "Northern Leaf Blight causes large, cigar-shaped gray-green to tan lesions (5-15 cm long) on corn leaves. Under humid conditions, dark sporulation appears in the lesion center. Severe infection can kill upper leaves before grain fill and reduce yield by 30-50%.",
      treatments: [
        "Apply Propiconazole 25% EC at 0.5ml/litre at tasseling stage",
        "Use Tebuconazole 25.9% EC at 0.7ml/litre for systemic control",
        "Spray Azoxystrobin 23% SC at 1ml/litre to protect remaining healthy tissue",
        "Improve field drainage and avoid excessive nitrogen application"
      ],
      prevention: [
        "Plant resistant hybrid varieties (check hybrid resistance ratings)",
        "Practice 2-year crop rotation with non-host crops",
        "Bury crop residues deeply by tillage after harvest",
        "Avoid late planting which increases exposure during humid season"
      ]
    },
    {
      disease: "Corn Common Rust",
      latin_name: "Puccinia sorghi",
      confidence: 90,
      severity: "Moderate",
      spread_risk: "High",
      stage: "Early-Mid",
      affected_area: "20-40%",
      description: "Common rust produces small, circular to elongated, golden-brown to brick-red pustules scattered on both leaf surfaces. As pustules mature they turn dark brown-black. Spread is rapid via airborne urediniospores under cool, humid conditions.",
      treatments: [
        "Apply Mancozeb 75% WP at 2.5g/litre at first signs of rust pustules",
        "Spray Tebuconazole 25.9% EC at 0.7ml/litre for systemic rust control",
        "Use Propiconazole + Difenoconazole combination for resistant rust strains",
        "Time applications before tassel stage for maximum grain protection"
      ],
      prevention: [
        "Select rust-resistant hybrid varieties for your region",
        "Early planting avoids peak rust infection periods",
        "Monitor crop from V6 stage weekly for early rust detection",
        "Avoid dense planting which creates humid microclimate"
      ]
    },
    {
      disease: "Corn Gray Leaf Spot",
      latin_name: "Cercospora zeae-maydis",
      confidence: 86,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Mid-Late",
      affected_area: "25-45%",
      description: "Gray leaf spot produces rectangular, tan to gray lesions delimited by leaf veins. Lesions run parallel to leaf veins giving a distinctive ladder-like pattern. The disease is favoured by warm, humid conditions and continuous corn cropping.",
      treatments: [
        "Apply Azoxystrobin 23% SC at 1ml/litre at VT/R1 growth stage",
        "Use Propiconazole 25% EC at 0.5ml/litre alternated with strobilurins",
        "Foliar fertilizer application to boost plant immunity",
        "Remove severely infected lower leaves to reduce inoculum"
      ],
      prevention: [
        "Rotate corn with soybean or other non-host crops for 2+ years",
        "Bury corn residues by tillage — pathogen survives on crop debris",
        "Choose gray leaf spot resistant hybrids for high-risk areas",
        "Reduce plant density to improve air circulation within canopy"
      ]
    }
  ],

  Rice: [
    {
      disease: "Rice Blast",
      latin_name: "Magnaporthe oryzae",
      confidence: 95,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "30-60%",
      description: "Rice blast is the most important disease of rice worldwide. It causes diamond-shaped lesions with grey-green centers and brown borders on leaves. Neck blast, which infects the panicle neck, can cause complete grain loss. The pathogen produces prolific conidia under humid conditions.",
      treatments: [
        "Apply Tricyclazole 75% WP (Beam) at 0.6g/litre — most effective systemic fungicide",
        "Use Isoprothiolane 40% EC (Fuji-One) at 1.5ml/litre for neck blast control",
        "Spray Carbendazim 50% WP at 1g/litre as curative treatment",
        "Drain fields for 3-5 days to reduce humidity at crop canopy level"
      ],
      prevention: [
        "Use blast-resistant varieties: IR 64, Pusa Basmati 1, Swarna Sub-1",
        "Avoid excessive nitrogenous fertilizer — high N increases susceptibility",
        "Maintain balanced silicon nutrition (silica improves leaf hardness)",
        "Apply seed treatment with Carbendazim 50% WP at 2g/kg seed"
      ]
    },
    {
      disease: "Rice Brown Spot",
      latin_name: "Cochliobolus miyabeanus",
      confidence: 88,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Early-Mid",
      affected_area: "20-40%",
      description: "Brown spot causes small, circular to oval dark brown spots with light brown to gray centers on leaves. It is strongly associated with nutrient-deficient soils, particularly potassium deficiency. Historically caused the 1943 Bengal Famine.",
      treatments: [
        "Apply Mancozeb 75% WP at 2.5g/litre for foliar disease control",
        "Correct soil potassium deficiency — apply MOP (Muriate of Potash) at 60 kg/ha",
        "Use Iprobenfos (Kitazin) at 1.5ml/litre for systemic control",
        "Improve soil organic matter with green manure incorporation"
      ],
      prevention: [
        "Maintain adequate soil fertility — test and correct K and Si levels",
        "Use certified healthy seeds and treat with Thiram 75% WS at 3g/kg",
        "Avoid water stress during critical crop growth stages",
        "Use resistant/tolerant varieties for low-fertility soils"
      ]
    }
  ],

  Wheat: [
    {
      disease: "Wheat Yellow Rust (Stripe Rust)",
      latin_name: "Puccinia striiformis f.sp. tritici",
      confidence: 93,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "30-55%",
      description: "Yellow rust causes bright yellow-orange pustules arranged in stripes along leaf veins, giving a distinctive striped appearance. It spreads rapidly via wind-borne urediniospores under cool (8-15°C), humid conditions. Severe epidemics can cause 70-100% yield loss.",
      treatments: [
        "Apply Propiconazole 25% EC (Tilt) at 0.5ml/litre immediately on first symptoms",
        "Use Tebuconazole 25.9% EC at 0.7ml/litre for systemic rust control",
        "Spray Hexaconazole 5% EC at 2ml/litre as an alternative triazole",
        "Make second spray 15-21 days after first if disease pressure continues"
      ],
      prevention: [
        "Sow rust-resistant varieties: HD 2967, PBW 550, GW 322",
        "Avoid very early sowing which increases exposure during cool humid period",
        "Monitor crop from tillering stage for early rust detection",
        "Remove volunteer wheat plants between seasons to reduce inoculum"
      ]
    },
    {
      disease: "Wheat Powdery Mildew",
      latin_name: "Blumeria graminis f.sp. tritici",
      confidence: 87,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Early",
      affected_area: "20-35%",
      description: "Powdery mildew causes white to gray powdery patches on leaves, sheaths, and spikes. Under high nitrogen conditions and cool weather, the fungus can cover entire plant surfaces. It reduces photosynthesis and grain quality significantly.",
      treatments: [
        "Apply Triadimefon 25% WP at 0.5g/litre at first signs of mildew",
        "Use Sulphur 80% WP at 3g/litre — effective organic-approved option",
        "Spray Propiconazole 25% EC at 0.5ml/litre for systemic control",
        "Avoid excessive nitrogen application which promotes lush susceptible growth"
      ],
      prevention: [
        "Use mildew-resistant wheat varieties for your agro-climatic zone",
        "Maintain balanced N:P:K ratio — avoid excess nitrogen",
        "Ensure adequate plant spacing for good air circulation",
        "Early sowing in optimal planting window reduces mildew risk"
      ]
    }
  ],

  Apple: [
    {
      disease: "Apple Scab",
      latin_name: "Venturia inaequalis",
      confidence: 94,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "35-60%",
      description: "Apple scab is the most important disease of apple worldwide. It causes olive-green to black velvety lesions on leaves and dark, scabby, corky lesions on fruit. Severely affected fruits crack and become unmarketable. The pathogen overwinters in fallen infected leaves.",
      treatments: [
        "Apply Captan 50% WP at 2.5g/litre — most effective protectant fungicide",
        "Use Myclobutanil 10% WP at 1g/litre for systemic post-infection control",
        "Spray Thiophanate-methyl 70% WP at 1g/litre for kickback activity",
        "Maintain 7-10 day spray intervals during wet spring periods"
      ],
      prevention: [
        "Collect and destroy fallen leaves in autumn to destroy overwintering inoculum",
        "Plant scab-resistant varieties: Priscilla, Liberty, Freedom, Redfree",
        "Prune to open canopy for better air circulation and spray penetration",
        "Apply urea to fallen leaves in autumn to accelerate decomposition"
      ]
    },
    {
      disease: "Apple Black Rot",
      latin_name: "Botryosphaeria obtusa",
      confidence: 88,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Mid-Late",
      affected_area: "25-45%",
      description: "Black rot causes circular, purple-bordered lesions on leaves (frog-eye leaf spot) and concentric ring rot on fruit. Infected fruit mummify and remain on the tree as cankers. The pathogen enters through wounds and weak bark.",
      treatments: [
        "Apply Captan 50% WP at 2.5g/litre from pink bud stage through harvest",
        "Prune out infected wood during dormant season and burn the prunings",
        "Use Thiophanate-methyl for systemic control of fruit rot",
        "Seal large pruning wounds with appropriate wound sealant"
      ],
      prevention: [
        "Remove mummified fruits and dead wood from orchard — primary inoculum source",
        "Avoid wounding trees during summer operations",
        "Maintain tree vigor through balanced nutrition and irrigation",
        "Practice clean cultivation to remove alternate weed hosts"
      ]
    }
  ],

  Grape: [
    {
      disease: "Grape Powdery Mildew",
      latin_name: "Erysiphe necator (Uncinula necator)",
      confidence: 92,
      severity: "High",
      spread_risk: "High",
      stage: "Early-Mid",
      affected_area: "30-50%",
      description: "Powdery mildew is the most important disease of grapes worldwide. It produces a white powdery coating on all green parts including berries. Infected berries crack, exposing seeds, and develop off-flavors. The disease thrives in warm, dry weather with moderate humidity.",
      treatments: [
        "Apply Sulphur 80% WP at 3g/litre — most effective and affordable option",
        "Use Tebuconazole 25.9% EC at 0.5ml/litre for systemic control",
        "Spray Myclobutanil 10% WP at 1g/litre to protect new growth",
        "Make applications every 10-14 days from bud burst through veraison"
      ],
      prevention: [
        "Train vines on trellises to improve air circulation through canopy",
        "Remove infected shoot tips and leaves during the growing season",
        "Apply preventive sulphur sprays from bud burst stage",
        "Choose powdery mildew tolerant grape varieties where possible"
      ]
    },
    {
      disease: "Grape Black Rot",
      latin_name: "Guignardia bidwellii",
      confidence: 86,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "30-55%",
      description: "Black rot causes reddish-brown circular lesions with black pycnidia dots on leaves and results in shriveled, mummified black berries. Infection occurs during wet periods. Mummified berries are primary source of inoculum for following seasons.",
      treatments: [
        "Apply Myclobutanil 10% WP at 1g/litre from early shoot growth",
        "Use Captan 50% WP at 2.5g/litre as protectant between DMI applications",
        "Spray Mancozeb 75% WP at 2.5g/litre during wet weather periods",
        "Continue spray program until berries reach 8% sugar content"
      ],
      prevention: [
        "Remove all mummified berries and infected leaves before dormant pruning",
        "Prune to improve air circulation and reduce leaf wetness duration",
        "Apply dormant copper spray to reduce overwintering inoculum",
        "Begin spray program early — before first leaf unfurls"
      ]
    }
  ],

  Cotton: [
    {
      disease: "Cotton Bacterial Blight",
      latin_name: "Xanthomonas axonopodis pv. malvacearum",
      confidence: 91,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "30-50%",
      description: "Bacterial blight causes angular water-soaked lesions on leaves that turn brown and are limited by leaf veins. Boll infection causes dark watery rot that destroys the fiber. The disease spreads through rain splash, contaminated seeds, and farm tools.",
      treatments: [
        "Apply copper oxychloride 50% WP at 3g/litre as preventive spray",
        "Use Streptocycline at 200ppm for systemic bacterial control",
        "Remove and destroy infected plant parts and bolls",
        "Avoid field operations when foliage is wet to prevent spread"
      ],
      prevention: [
        "Use certified disease-free acid-delinted seeds",
        "Treat seeds with Carbendazim 50% WP at 2g/kg before sowing",
        "Plant resistant varieties: Suraj, LRA 5166, MCU 5",
        "Avoid high nitrogen fertilization which promotes lush susceptible growth"
      ]
    },
    {
      disease: "Cotton Alternaria Leaf Spot",
      latin_name: "Alternaria macrospora",
      confidence: 85,
      severity: "Moderate",
      spread_risk: "Medium",
      stage: "Early-Mid",
      affected_area: "20-40%",
      description: "Alternaria leaf spot causes circular to irregular reddish-brown spots with concentric rings on cotton leaves. Centers may dry out and fall away creating a shot-hole appearance. Severe infection causes premature defoliation reducing fiber quality.",
      treatments: [
        "Spray Mancozeb 75% WP at 2.5g/litre at first disease appearance",
        "Apply Chlorothalonil 75% WP at 2g/litre every 10 days during wet periods",
        "Use Iprodione 50% WP at 1g/litre for resistant strains",
        "Remove severely infected lower leaves to reduce disease spread"
      ],
      prevention: [
        "Use hot water treated seeds (55°C for 30 minutes)",
        "Maintain balanced crop nutrition — avoid potassium deficiency",
        "Avoid overhead irrigation during humid weather",
        "Rotate cotton with non-host crops for at least 2 seasons"
      ]
    }
  ],

  Pepper: [
    {
      disease: "Pepper Bacterial Spot",
      latin_name: "Xanthomonas euvesicatoria",
      confidence: 90,
      severity: "High",
      spread_risk: "High",
      stage: "Mid",
      affected_area: "30-50%",
      description: "Bacterial spot causes small, circular water-soaked lesions surrounded by yellow halos on pepper leaves. Lesions turn dark brown and leaves may yellow and drop. Fruit infections create raised, scabby lesions reducing marketability significantly.",
      treatments: [
        "Apply copper hydroxide 77% WP at 3g/litre every 7 days during wet weather",
        "Use Kasugamycin 3% SL at 1ml/litre for systemic antibacterial activity",
        "Remove and destroy heavily infected plant material",
        "Avoid all mechanical transmission — sanitize tools with 70% alcohol"
      ],
      prevention: [
        "Use certified disease-free transplants from reputable nurseries",
        "Treat seeds with hot water (52°C for 30 minutes) before sowing",
        "Install windbreaks to reduce rain splash transmission between plants",
        "Use drip irrigation to keep foliage dry and reduce disease spread"
      ]
    }
  ]
};

// ============================================================
// KEYWORD-BASED SYMPTOM MATCHING
// ============================================================
const SYMPTOM_KEYWORDS = {
  "yellow":       ["Yellow Rust", "Yellow Leaf Curl", "Bacterial Spot"],
  "brown":        ["Early Blight", "Late Blight", "Brown Spot"],
  "black":        ["Late Blight", "Black Rot", "Alternaria"],
  "spot":         ["Early Blight", "Bacterial Spot", "Brown Spot", "Leaf Spot"],
  "rust":         ["Yellow Rust", "Common Rust", "Stem Rust"],
  "blight":       ["Late Blight", "Early Blight", "Bacterial Blight"],
  "wilt":         ["Fusarium Wilt", "Late Blight", "Bacterial Wilt"],
  "mold":         ["Leaf Mold", "Powdery Mildew", "Downy Mildew"],
  "white":        ["Powdery Mildew", "Leaf Mold"],
  "curl":         ["Yellow Leaf Curl Virus", "Bacterial Spot"],
  "rot":          ["Black Rot", "Late Blight", "Crown Rot"],
  "lesion":       ["Early Blight", "Late Blight", "Rust"],
  "stripe":       ["Yellow Rust (Stripe Rust)", "Corn Northern Leaf Blight"],
  "streak":       ["Yellow Rust", "Viral Streak"],
  "ring":         ["Early Blight", "Alternaria Leaf Spot", "Black Rot"],
  "necrosis":     ["Late Blight", "Bacterial Blight", "Alternaria"],
  "powder":       ["Powdery Mildew"],
  "pustule":      ["Common Rust", "Yellow Rust", "Stem Rust"],
};

// ============================================================
// HEALTHY RESULT
// ============================================================
const HEALTHY_RESULT = {
  disease: "No Disease Detected — Plant Healthy",
  latin_name: "Healthy (no pathogen detected)",
  confidence: 97,
  severity: "Low",
  spread_risk: "Low",
  stage: "Healthy",
  affected_area: "< 1%",
  description: "The ViT-B/16 model analysis indicates no significant disease patterns detected in the provided input. The crop appears to be in healthy condition. Continue regular monitoring and maintain preventive agronomic practices.",
  treatments: [
    "Continue regular monitoring — inspect plants twice weekly",
    "Maintain optimal irrigation and balanced NPK fertilization",
    "Keep field clean of weeds which can harbor pests and pathogens",
    "Document crop growth stages for future reference"
  ],
  prevention: [
    "Apply preventive copper-based fungicide spray during high-humidity periods",
    "Maintain crop hygiene — remove dead leaves and debris regularly",
    "Continue using disease-free certified seeds and transplants",
    "Monitor weather forecast and apply preventive sprays before predicted rain"
  ]
};
