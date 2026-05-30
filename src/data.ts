import { Language, MarketplaceProduct, WeatherAlert, User, Farmer, Loan, Repayment, Notification } from './types';

// Multi-language Translation Catalog
export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Nav & Shell
    appName: "Kuganda Tech",
    tagline: "Bridging finance and the soil. Your harvest, our priority.",
    harvest: "Harvest",
    market: "Market",
    loans: "Loans",
    account: "Account",
    adminPanel: "Admin Panel",
    notifications: "Notifications",
    contact: "Contact",
    language: "Language",
    logout: "Log Out",
    login: "Log In",
    register: "Register",

    // Landing Page
    heroTitle: "Fast money for farmers. No paperwork. No hidden fees.",
    heroSub: "Kuganda Tech provides instant credit tailored to your crop cycle. Apply in minutes and receive funds directly to your mobile wallet.",
    applyNow: "Apply for a Loan",
    howItWorks: "How It Works",
    verifiedFarmer: "Verified Farmer",
    loanApproved: "Loan Approved",
    securePay: "Secure Mobile MM",
    agriCoop: "Agri-Coop Union",
    regionalBank: "Regional Bank Partner",
    sustainable: "Sustainable Growth",
    minutesTitle: "A loan in minutes",
    minutesSub: "Three simple steps to grow your farm.",
    step1Title: "Share Your Data",
    step1Desc: "Link your farm size and national ID. No complicated paper forms or physical banks required.",
    step2Title: "Get Instant Approval",
    step2Desc: "Our smart credit model evaluates your farm crop instantly and ofers a tailored low-interest harvest-based rate.",
    step3Title: "Receive Funds",
    step3Desc: "Funds are sent immediately to your MTN, Airtel or M-Pesa smartphone wallet. Use it for seeds, fertilizer, or labor.",
    repaymentTitle: "Harvest-Based Repayment",
    repaymentDesc: "We don't ask for money when you are planting. We only collect when you sell your crops.",
    repaymentCheck1: "Repayment windows aligned with crop cycles",
    repaymentCheck2: "Low, transparent interest with no late fees",
    repaymentCheck3: "Flexible extensions if the harvest is delayed",
    chartPlanting: "Planting",
    chartGrowing: "Growing",
    chartHarvest: "Harvest (100%)",
    chartMarket: "Market Day",
    chartNote: "Payments required only at 100% Harvest stage",
    voicesField: "Voices from the field",
    readyExpand: "Ready to expand your harvest?",
    joinThousands: "Join 50,000+ farmers using Kuganda Tech to grow their futures.",
    applyForCredit: "Apply Now for Credit",
    footerText: "Bridging the gap between finance and the soil. Your harvest, our priority.",
    allRightsReserved: "© 2026 Kuganda Tech. All rights reserved.",

    // Farmer Form & Login
    phoneNum: "Phone Number",
    fullName: "Full Name",
    nationalId: "National ID / Voter ID",
    districtRegion: "District / Region (e.g. Jinja, Nakuru)",
    chooseCounty: "Country",
    farmSizeBtn: "Farm Size (Acreage)",
    primaryCropSelect: "Primary Crop Type",
    saveOffline: "Save Offline",
    registerSuccess: "Registration Saved to Device! You are now logged in offline-first.",
    loginTitle: "Access Your Account",
    enterRegisteredPhone: "Enter your registered phone number",
    aboutKuganda: "About Kuganda Tech",
    aboutDesc: "Kuganda Tech is an East African agriculture credit solution, empowering smallholder farmers by offering unsecured loans backed by harvest cycles. Built specifically for entry-level smartphone devices and slow edge connections with absolute offline compatibility.",

    // Loan Application
    step1: "Step 1: Loan Details",
    step2: "Step 2: Farm Details",
    step3: "Step 3: Repayment Preview",
    howMuchNeed: "What do you need funding for?",
    loanAmount: "Loan Amount",
    loanPurpose: "Loan Purpose",
    farmDetailsTitle: "Tell us about your farm",
    acresLabel: "Acres",
    purposeSeeds: "Seeds",
    purposeFertilizer: "Fertilizer",
    purposeLabor: "Labor",
    purposeLivestock: "Livestock",
    purposeEquipment: "Equipment",
    academicTip: "Accurate farm details help us offer better interest rates tailored to your harvest cycle.",
    reviewRepayment: "Review Repayment",
    principalAmt: "Principal Amount",
    harvestMonth: "Harvest Month (Repayment)",
    totalRepay: "Total to Repay",
    aprLabel: "Estimated APR based on cycle",
    guaranteeTitle: "Kuganda Safety Guarantee",
    guaranteeDesc: "If your harvest is delayed due to weather, you can extend your repayment by up to 30 days without penalty.",
    back: "Back",
    nextFarm: "Next: Farm Details",
    nextReview: "Next: Review Summary",
    submitApplication: "Submit Application",

    // Dashboard
    welcomeFarmer: "Welcome, Farmer",
    performanceOverview: "Here is your farm's performance overview for this season.",
    currentBalance: "Current Loan Balance",
    nextRepayDate: "Next Repayment Date",
    payNow: "Pay Now",
    daysToHarvest: "Days to Harvest",
    weatherAlert: "Weather Alert & Advisory",
    farmingTipTitle: "Farming Tip",
    recentActivity: "Recent Activity",
    cropAdvisoryTitle: "Crop Advisory for this Month",
    repaymentSuccess: "Repayment Successful",
    loanStatusUpdate: "Loan Status Update",
    inputsDelivered: "Inputs Delivered",

    // Marketplace
    searchPlaceholder: "Search seeds, fertilizer, tools...",
    allProducts: "All Products",
    categories: "Categories",
    allCategories: "All Categories",
    cerealsGrains: "Cereals & Grains",
    soilNutrition: "Soil Nutrition",
    irrigationTools: "Irrigation Tools",
    kugandaVerified: "Kuganda Verified",
    verifiedBadgeDesc: "Suppliers marked with this badge have passed our community quality audit.",
    addToCart: "Add to Cart",
    cartSummary: "Shopping Cart",
    cartEmpty: "Your cart is empty",
    checkoutBtn: "Place Order (Mobile MM)",
    supplier: "Supplier",

    // Admin Panel
    adminDashboard: "Admin Administration Console",
    farmerAnalytics: "Farmer Analytics & Approvals",
    exportReports: "Export Reports (CSV)",
    regionalStats: "Regional Credit Statistics",
    loanStateApproved: "Approved",
    loanStateRejected: "Rejected",
    loanStatePending: "Pending Processing",
    totalLoansDisbursed: "Total Disbursed",
    repaymentRateLabel: "Average Repayment Rate",
    activeFarmersLabel: "Active Managed Farmers"
  },
  lg: {
    // Luganda Nav & Shell
    appName: "Kuganda Tech",
    tagline: "Okwegatta ku by'ensimbi n'ettaka. Okukungula kwo kye kikulu gye tuli.",
    harvest: "Okwengula",
    market: "Akatale",
    loans: "Mizigo",
    account: "Akawunti",
    adminPanel: "Kakiiko ka Gavumenti",
    notifications: "Mawulire",
    contact: "Tukolagane",
    language: "Olulimi",
    logout: "Siga genda",
    login: "Yingira",
    register: "Wandiisa",

    // Landing Page
    heroTitle: "Sente z'abalimi amangu. Tewali kuwandiika kungi. Tewakufera.",
    heroSub: "Kuganda Tech ekuwa ensimbi nnoonya ezigerekerwa mu kaseera ko ak'okukungulirako. Saba mu ddakiika ntonnyeze we zere ku ssimu yo.",
    applyNow: "Saba Loona Kati",
    howItWorks: "Enkola Bweberi",
    verifiedFarmer: "Mulimi Akakasiddwa",
    loanApproved: "Loona Ekkiriziddwa",
    securePay: "Sente za Simu MTN/Airtel",
    agriCoop: "Kibiina ky'Abalimi",
    regionalBank: "Bbanka ya Wansi",
    sustainable: "Kukula Kw'emiti",
    minutesTitle: "Loona mu ddakiika ntonnyeze",
    minutesSub: "Eby'okusatu ebyangu okukulakulanya ennimiro yo.",
    step1Title: "Gabana data wo",
    step1Desc: "Onyweza obugazi bw'olulimira ne namba ya Id yo. Tewali mbeera ya banka ekalubya.",
    step2Title: "Amangu ddala Ekkirizibwa",
    step2Desc: "Enkola yaffe ey'okupima ebintu epima amangu ennimiro yo ne kuwa ensimbi n'ebbeeyi ennyangu eya wansi we we.",
    step3Title: "Funa Esente Zzo",
    step3Desc: "Sente zisindikibwa amangu ku ssimu yo MTN oba Airtel Wallet. Kozesa ku nsiggo oba ebijimusa.",
    repaymentTitle: "Okusasula ku Kukungula",
    repaymentDesc: "Tetusaba nsimbi nga tennasimba. Tusaba zokka nga we tumaze okukungula emmere yo.",
    repaymentCheck1: "Okusasula okulina okugereka n'okukungula emmere ko",
    repaymentCheck2: "Amagoba amatono buli mwezi awatali kusasula kirala",
    repaymentCheck3: "Okuwayo ekiseera ekinene singa embeera y'obudde eyonoona ebisimbiddwa",
    chartPlanting: "Kusimba",
    chartGrowing: "Kukula",
    chartHarvest: "Harvest (100%)",
    chartMarket: "Katale",
    chartNote: "Okusasula kwa kwekala mu kaseera k'okukungula kwokka",
    voicesField: "Ed DOBZI ly'abantu mu kibanja",
    readyExpand: "Oyagala okugaziya ennimiro yo?",
    joinThousands: "Yegatta ku balimi abasoba mu 50,000 abakozesa Kuganda Tech okukulakulana.",
    applyForCredit: "Saba Sente Kati",
    footerText: "Kuganda Tech eyamba abalimi amangu n'ensimbi mangu egerekerwa ku makungula g'emmere.",
    allRightsReserved: "© 2026 Kuganda Tech. Ebya kukuubibwa byonna bibikiddwa.",

    // Farmer Form & Login
    phoneNum: "Namba y'essimu",
    fullName: "Erinnya Lyo",
    nationalId: "Namba ya ID y'Eggwanga",
    districtRegion: "Ekitundu / Disitulikiti (e.g. Jinja, Masaka)",
    chooseCounty: "Ensi",
    farmSizeBtn: "Obunene bw'ettaka (Eeka)",
    primaryCropSelect: "Ekirime ky'Osinze Okusimba",
    saveOffline: "Terekera ku simu (Offline)",
    registerSuccess: "Owandisiddwa bulungi ku ssimu yo ne mu nkola ey'offline!",
    loginTitle: "Yingira ku Akawunti",
    enterRegisteredPhone: "Nyweza namba ya simu gye wawandiisa",
    aboutKuganda: "Kuganda Tech kye ki?",
    aboutDesc: "Kuganda Tech nteekateeka ey'ebyensimbi erasa abalimi abasimba emmere, ne basobola okufuna loona etaliiko bikutundu kyonna eya amakungula.",

    // Loan Application
    step1: "Etendera 1: Ebifa ku Sente",
    step2: "Etendera 2: Ebifa ku Nnimiro",
    step3: "Etendera 3: Okusasula",
    howMuchNeed: "Sente zino oyagala kuzikozesa ku ki?",
    loanAmount: "Omuwendo gwa Sente",
    loanPurpose: "Nsonga y'okusaba loona",
    farmDetailsTitle: "Tubuulire ku nnimiro yo",
    acresLabel: "Eeka",
    purposeSeeds: "Ensiggo",
    purposeFertilizer: "Ekinyusa",
    purposeLabor: "Abakozi",
    purposeLivestock: "Ebisolo",
    purposeEquipment: "Ebikola mu nnimiro",
    academicTip: "Ebikwata ku nnimiro yo bituyamba okukuwa amagoba agase embuli.",
    reviewRepayment: "Kebera Okusasula",
    principalAmt: "Sente ze bakusiimidde",
    harvestMonth: "Omwezi gw'okusasula (Harvest)",
    totalRepay: "Zonna Z'olinsasula",
    aprLabel: "Omubatiziddwa gw'Amagoba",
    guaranteeTitle: "Obukuumi okuva ku Kuganda",
    guaranteeDesc: "Singa enkungula yo ekerewa olw'embeera y'obudde, osobola okuwongerwa ennaku 30 awatali mbeera y'okukola kibi.",
    back: "Mabega",
    nextFarm: "Genda ku Bifa ku Nnimiro",
    nextReview: "Genda ku kukebera loona",
    submitApplication: "Weereza okusaba kwo",

    // Dashboard
    welcomeFarmer: "Nsanyuse okukubona, Mulimi",
    performanceOverview: "Embeera y'olulimira lwo mu kaseera kano ak'Okwaka.",
    currentBalance: "Ebbanja lya Loona Lirina Kati",
    nextRepayDate: "Olunaku lw'Okusasula",
    payNow: "Sasula Kati",
    daysToHarvest: "Ennaku z'okukungula",
    weatherAlert: "Embeera y'Obudde n'Amagezi",
    farmingTipTitle: "Amagezi g'Okulima",
    recentActivity: "Embeera eyesembeyo",
    cropAdvisoryTitle: "Amagezi ku lulimirwa lwo buli mwezi",
    repaymentSuccess: "Okusasula ku potereddwa bulungi",
    loanStatusUpdate: "Embeera ya Loona yo Ekubiddwa",
    inputsDelivered: "Ebikozesebwa mu Nnimiro Biweereddwa",

    // Marketplace
    searchPlaceholder: "Noonya ensiggo, ebijimusa, ebyuma...",
    allProducts: "Ebintu Byonna",
    categories: "Ebitongole",
    allCategories: "Ebitongole Byonna",
    cerealsGrains: "Mmere ya mpeke",
    soilNutrition: "Eby'ettaka kulongoosa",
    irrigationTools: "Eby'amazzi okufukirira",
    kugandaVerified: "Kuganda Akakasiddwa",
    verifiedBadgeDesc: "Abakulembeze bano baayita mu nkola yaffe ey'okukebera omutindo gukulumbirwa.",
    addToCart: "Teekamu Akatanda",
    cartSummary: "Emere gy'Olina mu Kakatu",
    cartEmpty: "Akatanda ko tewali kintu",
    checkoutBtn: "Gula Kati (Simu Money)",
    supplier: "Omusuubuzi",

    // Admin Panel
    adminDashboard: "Enkumi Entongole eye Kuganda",
    farmerAnalytics: "Okupima abalimi ne Okukasibwa",
    exportReports: "Senda Ripoooti (CSV)",
    regionalStats: "Regional Credit Statistics",
    loanStateApproved: "Approved",
    loanStateRejected: "Rejected",
    loanStatePending: "Pending Processing",
    totalLoansDisbursed: "Diga dda zonna eziweereddwa",
    repaymentRateLabel: "Okusasula okwa bulijjo bulungi",
    activeFarmersLabel: "Abalimi Abakola"
  },
  sw: {
    // Swahili Nav & Shell
    appName: "Kuganda Tech",
    tagline: "Kuunganisha kifedha na udongo. Mavuno yako, kipaumbele chetu.",
    harvest: "Mavuno",
    market: "Soko",
    loans: "Mikopo",
    account: "Akaunti",
    adminPanel: "Dashibodi ya Admin",
    notifications: "Arifa",
    contact: "Wasiliana nasi",
    language: "Lugha",
    logout: "Ondoka",
    login: "Ingia",
    register: "Jiandikishe",

    // Landing Page
    heroTitle: "Pesa za haraka kwa wakulima. Hakuna karatasi nyingi. Hakuna ada zilizofichwa.",
    heroSub: "Kuganda Tech inatoa mikopo ya papo hapo kulingana na msimu wako wa mavuno. Omba kwa dakika chache na upokee fedha kwenye simu yako.",
    applyNow: "Omba Mkopo Sasa",
    howItWorks: "Jinsi Inavyofanya Kazi",
    verifiedFarmer: "Mkulima Aliyethibitishwa",
    loanApproved: "Mkopo Umeidhinishwa",
    securePay: "Pesa za Simu Salama",
    agriCoop: "Chama cha Ushirika",
    regionalBank: "Benki mshirika wa kikanda",
    sustainable: "Maendeleo Endelevu",
    minutesTitle: "Mkopo Ndani ya Dakika Chache",
    minutesSub: "Hatua tatu rahisi kukuza shamba lako.",
    step1Title: "Shiriki Maelezo Yako",
    step1Desc: "Unganisha ukubwa wa shamba lako na kitambulisho chako. Hakuna makaratasi magumu ya benki.",
    step2Title: "Uthibitisho wa Papo Hapo",
    step2Desc: "Mfumo wetu wa tathmini ya mavuno unapima mazao yako na kukupatia mkopo wa bei ya chini wa kulipia wakati wa mavuno.",
    step3Title: "Pokea Fedha",
    step3Desc: "Fedha zinatumwa mara moja kwenye pochi yetu ya Airtel au M-Pesa. Tumia kwa mbegu, mbolea au vibarua.",
    repaymentTitle: "Malipo Wakati wa Mavuno",
    repaymentDesc: "Hatuulizi malipo wakati unapanda mazao. Tunakusanya tu baada ya wewe kuuza mavuno yako.",
    repaymentCheck1: "Muda wa kulipa unalandana na mzunguko wa mavuno",
    repaymentCheck2: "Riba ya chini isiyo na gharama za kuchelewa kulipa",
    repaymentCheck3: "Uwezekano wa kuongeza muda wa siku 30 iwapo mavuno yamechelewa",
    chartPlanting: "Kupanda",
    chartGrowing: "Kukua",
    chartHarvest: "Mavuno (100%)",
    chartMarket: "Sokoni",
    chartNote: "Malipo yanahitajika tu wakati wa Mavuno ya 100%",
    voicesField: "Sauti Toka Mashambani",
    readyExpand: "Uko tayari kupanua mavuno yako?",
    joinThousands: "Jiunge na wakulima 50,000+ wanaotumia Kuganda Tech kukuza maisha yao.",
    applyForCredit: "Omba Mkopo Sasa",
    footerText: "Kuganda Tech inalenga kuleta usaidizi wa kifedha wa haraka kulingana na msimu wa mavuno wa wakulima.",
    allRightsReserved: "© 2026 Kuganda Tech. Haki zote zimehifadhiwa.",

    // Farmer Form & Login
    phoneNum: "Nambari ya Simu",
    fullName: "Majina Kamili",
    nationalId: "Kitambulisho cha Kitaifa / Kadi ya Mpiga Kura",
    districtRegion: "Wilaya / Mkoa (mfn. Jinja, Nakuru)",
    chooseCounty: "Nchi",
    farmSizeBtn: "Ukubwa wa Shamba (Katika Ekari)",
    primaryCropSelect: "Aina kuu ya Mazao",
    saveOffline: "Hifadhi Nje ya Mtandao (Offline)",
    registerSuccess: "Maelezo yamehifadhiwa kwenye simu na umeingia bila mtandao!",
    loginTitle: "Ingia kwenye Akaunti",
    enterRegisteredPhone: "Weka nambari ya simu uliyojisajili nayo",
    aboutKuganda: "Kuhusu Kuganda Tech",
    aboutDesc: "Kuganda Tech ni jukwaa la kifedha la Afrika Mashariki linalowapatia wakulima mikopo kulingana na mavuno bila dhamana au karatasi nyingi.",

    // Loan Application
    step1: "Hatua ya 1: Kuhusu Mkopo",
    step2: "Hatua ya 2: Kuhusu Shamba",
    step3: "Hatua ya 3: Uhakiki wa Malipo",
    howMuchNeed: "Je, unajiandaa kufadhili nini?",
    loanAmount: "Kiasi cha Mkopo",
    loanPurpose: "Kusudi la Mkopo",
    farmDetailsTitle: "Tueleze kuhusu shamba lako",
    acresLabel: "Ekari",
    purposeSeeds: "Mbegu",
    purposeFertilizer: "Mbolea",
    purposeLabor: "Wafanyakazi (Kibarua)",
    purposeLivestock: "Mifugo",
    purposeEquipment: "Vifaa vya kilimo",
    academicTip: "Maelezo sahihi ya shamba yanatusaidia kukupa riba nzuri kulingana na mavuno.",
    reviewRepayment: "Kagua Malipo Yako",
    principalAmt: "Kiasi Kikuu",
    harvestMonth: "Mwezi wa Mavuno (Njia ya Kulipa)",
    totalRepay: "Njia kamili ya Kulipa",
    aprLabel: "Idadi ya Riba",
    guaranteeTitle: "Dhamana ya Usalama ya Kuganda",
    guaranteeDesc: "Ikiwa mavuno yako yamechelewa kutokana na hali ya hewa, unaweza kuongezewa siku 30 za ziada za kulipa bila adhabu.",
    back: "Nyuma",
    nextFarm: "Gonga kwa Maelezo ya Shamba",
    nextReview: "Gonga Kupitia Mapitio ya Malipo",
    submitApplication: "Tuma Maombi ya Mkopo",

    // Dashboard
    welcomeFarmer: "Karibu, Mkulima",
    performanceOverview: "Huu ndio muhtasari wa utendaji wa shamba lako msimu huu.",
    currentBalance: "Salio la Mkopo wa Sasa",
    nextRepayDate: "Siku Inayofuata ya Kulipa",
    payNow: "Lipa Sasa",
    daysToHarvest: "Siku za Kuvuna",
    weatherAlert: "Tahadhari za Hali ya Hewa na Ushauri",
    farmingTipTitle: "Ushauri wa Kilimo",
    recentActivity: "Siku za Hivi Karibuni",
    cropAdvisoryTitle: "Ushauri wa Mazao kwa Mwezi Huu",
    repaymentSuccess: "Malipo Yamekamilika Kikamilifu",
    loanStatusUpdate: "Mabadiliko ya Mkopo",
    inputsDelivered: "Pembejeo Zimekabidhiwa Shambani",

    // Marketplace
    searchPlaceholder: "Tafuta mbegu, mbolea, vifaa vya kilimo...",
    allProducts: "Bidhaa Zote",
    categories: "Kategoria",
    allCategories: "Kategoria Zote",
    cerealsGrains: "Nafaka",
    soilNutrition: "Lishe la Udongo",
    irrigationTools: "Maji ya Kumwagilia",
    kugandaVerified: "Kuganda Aliyethibitishwa",
    verifiedBadgeDesc: "Wauzaji wenye beji hii wamepitia ukaguzi wetu wa ubora shambani.",
    addToCart: "Weka Kwenye Kikapu",
    cartSummary: "Kikapu chako cha Manunuzi",
    cartEmpty: "Kikapu chako kiko tupu",
    checkoutBtn: "Nunua Sasa (MM Wallet)",
    supplier: "Muuzaji",

    // Admin Panel
    adminDashboard: "Kikosi cha Uwala cha Kuganda",
    farmerAnalytics: "Uchambuzi wa Wakulima na Ruhusa",
    exportReports: "Nyongeza Ripoooti (CSV)",
    regionalStats: "Regional Credit Statistics",
    loanStateApproved: "Approved",
    loanStateRejected: "Rejected",
    loanStatePending: "Pending Processing",
    totalLoansDisbursed: "Jumla ya Fedha Zilizoidhinishwa",
    repaymentRateLabel: "Wastani wa Kulipa",
    activeFarmersLabel: "Wakulima Ambao Wamo Kazi"
  }
};

// Mock Static Products listing as requested
export const DEFAULT_PRODUCTS: MarketplaceProduct[] = [
  {
    id: "prod-1",
    name: "Hybrid Maize Seeds (2kg)",
    category: "Seeds",
    supplierName: "Nile Valley Agrotech",
    priceUgx: 12500,
    unit: "2kg package",
    imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVrCHyoZEIUj7IH486aW2N7zeUFC-h3NUtHa-rxPrKyJsNMv1PSYWHx1SeOFq_OiQJ5VVfFdA1HVz5zBKwVdpBzrzlfPy8i25FkjIDe5F3tvxLHKgaYh7bgyk-AQYnpVLAdFKBysMHxCBLalsPko8qv2N1YSLZbeRWcQHq25tZRcqTZjtcMsbWSm4io7YfQiWI1Mkh9wL7IVqD5olQ5OgI3gD2NL2qEdm2kuOr0SP0-GuygVEhG-L3LqeqNmecs7fHZBTYzGdm4-UH",
    description: "High-yield hybrid maize seeds suitable for short rains and medium altitudes. Drought resilient.",
    verified: true
  },
  {
    id: "prod-2",
    name: "Premium Nitrogen Booster Fertilizer",
    category: "Fertilizer",
    supplierName: "Kibo Green Ltd",
    priceUgx: 135000, // Equivalent value in UGX (approximately KES 4,800 is around UGX 135,000)
    unit: "50kg bag",
    imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6e-bwBe5VvyqiiAfk2bmQf_fX2zcqYeyOcWrB2uUWfoWnQWwlK-NO4-1cJt83SrmCmxn_pLpqpIPaGGWoMhDn4PEruJ6Vl_Jahzp11L5yxlqP_-Der5T5zkGR2bGZZuwG0Sv8Ml2Wwvwbhamr1cIAJVk1ZphX9zt6T1UvlTKqNE-joLSUZHhXL67oQWLm6P_N2rHjzVih_XL055HLkLxNF4KUnZUSkVytVM0tq4RhbDJqtLF9WVBp_mY7fp54OBvyKg-9wYgnT2Lv",
    description: "Premium grade granulated nitrogen booster CAN/UREA for excellent crop leaf development and yield size.",
    verified: true
  },
  {
    id: "prod-3",
    name: "Ergonomic Hand Trowel",
    category: "Equipment",
    supplierName: "Harvest Tools Co.",
    priceUgx: 35000,
    unit: "Steel Trowel",
    imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp1XR1v5fLCUqeHcQWqYWaa18-VQKCzmdrs_eQLYeMAgHjAGmXztLMKZQ8z619wZGJG_zemJjqDJq0pIg-Q2wrCY1nITHfUd10QnCza_FO_mBI4hhlqUgtJkV5faO5fWZ89_5CbiUYEHeDcgT0JZKeJfwN2jAinmo85pYgmZxFtpU3N08Gj3TaRzF7m0xeiCg_iu6zIC74mooIBtYyZBihQ4daTCyrtUq8Xx6OcHsfJjKZ_-DBxgkkewUXJdROjBybhZlgqsySYaBN",
    description: "Rustproof stainless steel head with soft comfort rub grip, built for durable farming tasks in rough soil.",
    verified: true
  },
  {
    id: "prod-4",
    name: "Smart Drip Kit (Small Farm)",
    category: "Equipment",
    supplierName: "AquaFlow Uganda",
    priceUgx: 145000,
    unit: "Kit for 0.25 Acre",
    imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBLO40XTSlr-jljfRBgiaxTprzot_dwCw19nIrSYg5W0SKdnajdM5fhn6q61dd2ocsCEzYihBGORpRcvgJguykH9Bjk9LvmE42ENUtyhfiQBP5d0ZENTFmO7sRkr7wz509XukyZUeCaDBfuwDiOubwdGyDB9id8kiQMvl9NzsUJ_BS0-xKcyKWcXxxFpdtSaGnoFxL9i-0CRHD1gjQwUDGK_e4nUDn_XM1HB11tNogmLTrx-Qaa8esnt7EpsRXSbdGVFbuNLG9wPPr",
    description: "Complete gravity drip irrigation kit with emitters, pipes, and adapters designed for small vegetable gardens.",
    verified: false
  }
];

export const DEFAULT_WEATHER_ALERTS: WeatherAlert[] = [
  {
    id: "w-1",
    region: "Jinja / Eastern Uganda",
    alertType: "Moderate Rain Expected",
    severity: "Moderate",
    message: "High probability (85%) of moderate Rainfall starting at 2:00 PM. Expecting 15mm-25mm precipitation.",
    farmingTip: "Ensure drainage channels are clear before the rain begins to prevent seedling waterlogging or rot.",
    date: "2026-05-21"
  },
  {
    id: "w-2",
    region: "Rift Valley / Kenya",
    alertType: "Pest Migration Warning",
    severity: "High",
    message: "Local authorities warned of Fall Armyworm activity detected in adjacent sub-counties.",
    farmingTip: "Check the whorls of young maize plants for pinholes and report any localized infestation immediately.",
    date: "2026-05-20"
  }
];

// Helper to interact with LocalStorage
export class StorageService {
  private static initKey(key: string, defaultValue: any) {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
    }
  }

  static initialize() {
    // Standard User
    this.initKey('kuganda_users', [
      {
        id: "usr-kamau",
        phoneNumber: "0772123456",
        name: "Farmer Kamau",
        role: "farmer",
        language: "en",
        createdAt: "2026-04-10T12:00:00Z"
      },
      {
        id: "usr-admin",
        phoneNumber: "0770999999",
        name: "Director Nakato",
        role: "admin",
        language: "en",
        createdAt: "2026-01-01T08:00:00Z"
      }
    ] as User[]);

    // Standard Farmers
    this.initKey('kuganda_farmers', [
      {
        id: "usr-kamau",
        userId: "usr-kamau",
        farmSizeAcres: 5.5,
        primaryCrop: "Maize",
        district: "Nakuru",
        country: "Kenya",
        harvestHistoryAvgUgx: 1800000,
        nationalId: "KE-9921827-X",
        creditScore: 710
      }
    ] as Farmer[]);

    // Standard Loans
    this.initKey('kuganda_loans', [
      {
        id: "loan-101",
        farmerId: "usr-kamau",
        farmerName: "Farmer Kamau",
        phoneNumber: "0772123456",
        amountUgx: 1200000, // KSh 42,500 is approximately 1.2M UGX
        repaymentPeriodMonths: 6,
        purpose: "Seeds",
        cropType: "Maize",
        farmSize: 5.5,
        repaymentAmountUgx: 1380000, // 15% estimated interest included
        status: "Approved",
        appliedDate: "2026-05-10",
        approvedDate: "2026-05-11",
        dueDate: "2026-11-10",
        syncedOffline: false
      }
    ] as Loan[]);

    // Standard Repayments
    this.initKey('kuganda_repayments', [
      {
        id: "rep-101",
        loanId: "loan-101",
        farmerId: "usr-kamau",
        amountPaidUgx: 150000, // ~KSh 5,000 paid as installment
        paymentMethod: "Mobile Money (MTN)",
        paymentDate: "2026-05-18",
        transactionReference: "TXN-MTN-88219A",
        statusString: "Verified"
      }
    ] as Repayment[]);

    // Standard Notifications
    this.initKey('kuganda_notifications', [
      {
        id: "notif-1",
        userId: "usr-kamau",
        title: "Loan Approved Successfully",
        message: "Your application of UGX 1,200,000 (KSh 42,500) has been approved and disbursed. Repayment due after harvest.",
        read: false,
        type: "loan",
        createdAt: "2026-05-11T09:00:00Z"
      },
      {
        id: "notif-2",
        userId: "usr-kamau",
        title: "Heavy rain advisory",
        message: "Rain is incoming in Nakuru. Protect open fertilization sacks.",
        read: true,
        type: "weather",
        createdAt: "2026-05-21T07:15:00Z"
      }
    ] as Notification[]);

    // Logged in user marker
    if (!localStorage.getItem('kuganda_curr_user_id')) {
      localStorage.setItem('kuganda_curr_user_id', "usr-kamau");
    }

    // Offline Queue
    if (!localStorage.getItem('kuganda_offline_loans')) {
      localStorage.setItem('kuganda_offline_loans', JSON.stringify([]));
    }
  }

  // Generic Get & Set
  static get<T>(key: string): T {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : ([] as unknown as T);
  }

  static set<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  static getCurrUser(): User | null {
    const id = localStorage.getItem('kuganda_curr_user_id');
    if (!id) return null;
    const users = this.get<User[]>('kuganda_users');
    return users.find(u => u.id === id) || null;
  }

  static getCurrFarmer(): Farmer | null {
    const user = this.getCurrUser();
    if (!user) return null;
    const farmers = this.get<Farmer[]>('kuganda_farmers');
    return farmers.find(f => f.userId === user.id) || null;
  }
}
