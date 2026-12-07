import type { Article, AuthorProfile } from "@/types/news";

export const AUTHORS: Record<string, AuthorProfile> = {
  tanvir: {
    name: "Tanvir Ahmed Chowdhury",
    nameBn: "তানভীর আহমেদ চৌধুরী",
    role: "Chief Infrastructure & Urban Affairs Correspondent",
    roleBn: "প্রধান অবকাঠামো ও নগর প্রতিবেদক",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Covers urban transit, megaproject finance, and national development across Bangladesh for The Bengal Meridian.",
    bioBn: "দ্য বেঙ্গল মেরিডিয়ানে নগর পরিবহন, মেগা প্রকল্প ও জাতীয় উন্নয়ন নিয়ে প্রতিবেদন করেন।",
  },
  nusrat: {
    name: "Nusrat Jahan Karim",
    nameBn: "নুসরাত জাহান করিম",
    role: "Senior Economics & Markets Editor",
    roleBn: "জ্যেষ্ঠ অর্থনীতি ও পুঁজিবাজার সম্পাদক",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Former financial analyst specializing in South Asian central banking, capital markets, and export competitiveness.",
    bioBn: "দক্ষিণ এশিয়ার কেন্দ্রীয় ব্যাংকিং, পুঁজিবাজার ও রপ্তানি অর্থনীতি নিয়ে বিশ্লেষণ করেন।",
  },
  rafiqul: {
    name: "Rafiqul Islam Bhuiyan",
    nameBn: "রফিকুল ইসলাম ভূঁইয়া",
    role: "Diplomatic & South Asia Bureau Chief",
    roleBn: "কূটনৈতিক ও দক্ষিণ এশিয়া ব্যুরো প্রধান",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Reports on Bay of Bengal geopolitics, regional trade corridors, and multilateral diplomacy.",
    bioBn: "বঙ্গোপসাগরীয় ভূরাজনীতি, আঞ্চলিক বাণিজ্য করিডোর এবং কূটনীতি নিয়ে লেখেন।",
  },
  sadia: {
    name: "Sadia Afrin Hossain",
    nameBn: "সাদিয়া আফরিন হোসেন",
    role: "Technology & AI Policy Correspondent",
    roleBn: "প্রযুক্তি ও এআই নীতিমালা প্রতিবেদক",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Covers artificial intelligence governance, semiconductor engineering, and telecom infrastructure.",
    bioBn: "কৃত্রিম বুদ্ধিমত্তা নীতিমালা, সেমিকন্ডাক্টর ও টেলিকম অবকাঠামো নিয়ে প্রতিবেদন করেন।",
  },
  mehedi: {
    name: "Mehedi Hasan Siddiqui",
    nameBn: "মেহেদী হাসান সিদ্দিকী",
    role: "Chief Sports Correspondent",
    roleBn: "প্রধান ক্রীড়া প্রতিবেদক",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Covers international Test and white-ball cricket alongside domestic football analytics.",
    bioBn: "আন্তর্জাতিক ক্রিকেট ও দেশীয় ফুটবলের কৌশলগত বিশ্লেষণ করেন।",
  },
  farhana: {
    name: "Dr. Farhana Rahman",
    nameBn: "ড. ফারহানা রহমান",
    role: "Contributing Columnist & Public Policy Fellow",
    roleBn: "কলামিস্ট ও জননীতি গবেষক",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Professor of Development Economics and advisor on digital workforce strategy in South Asia.",
    bioBn: "উন্নয়ন অর্থনীতির অধ্যাপক এবং দক্ষিণ এশিয়ার ডিজিটাল কর্মসংস্থান কৌশল উপদেষ্টা।",
  },
  tariqul: {
    name: "Ambassador Tariqul Islam",
    nameBn: "রাষ্ট্রদূত তারিকুল ইসলাম",
    role: "Senior Foreign Affairs Columnist",
    roleBn: "জ্যেষ্ঠ পররাষ্ট্র বিষয়ক কলামিস্ট",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Former career diplomat writing on Indo-Pacific maritime trade and regional security architecture.",
    bioBn: "সাবেক কূটনীতিক; ইন্দো-প্যাসিফিক সমুদ্র বাণিজ্য ও আঞ্চলিক নিরাপত্তা নিয়ে লেখেন।",
  },
  anika: {
    name: "Anika Tabassum",
    nameBn: "আনিকা তাবাসসুম",
    role: "Culture, Architecture & Climate Features Writer",
    roleBn: "সংস্কৃতি, স্থাপত্য ও জলবায়ু ফিচার লেখক",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Explores South Asian architecture, heritage craft economies, and coastal climate adaptation.",
    bioBn: "দক্ষিণ এশিয়ার স্থাপত্য, ঐতিহ্যবাহী কারুশিল্প ও উপকূলীয় জলবায়ু অভিযোজন নিয়ে লেখেন।",
  },
  editorial: {
    name: "The Meridian Editorial Board",
    nameBn: "মেরিডিয়ান সম্পাদকীয় বোর্ড",
    role: "Editorial Desk, Dhaka",
    roleBn: "সম্পাদকীয় বিভাগ, ঢাকা",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Institutional editorials representing the consensus view of The Bengal Meridian editorial leadership.",
    bioBn: "দ্য বেঙ্গল মেরিডিয়ানের সম্পাদকীয় নেতৃত্বের প্রাতিষ্ঠানিক মতামত।",
  },
};

export const DEMO_ARTICLES: Article[] = [
  {
    id: "art-001",
    slug: "dhaka-metro-rail-line-1-underground-corridor-breakthrough",
    title:
      "Dhaka Metro Rail Achieves Historic Underground Tunnel Breakthrough Linking Airport to Kamalapur",
    titleBn:
      "বিমানবন্দর থেকে কমলাপুর: ঢাকা মেট্রোরেল লাইন-১-এর ঐতিহাসিক ভূগর্ভস্থ টানেল সংযোগ সম্পন্ন",
    subtitle:
      "Engineers complete the deepest subterranean boring milestone beneath Dhaka's busiest arterial corridor, cutting projected north-south commute times to 24 minutes.",
    subtitleBn:
      "রাজধানীর ব্যস্ততম করিডোরের নিচে সবচেয়ে গভীর টানেল খনন সম্পন্ন; উত্তর-দক্ষিণ যাতায়াতে সময় লাগবে মাত্র ২৪ মিনিট।",
    excerpt:
      "Dhaka's first underground rapid transit network crossed a decisive engineering threshold on Monday as twin tunnel-boring machines broke through at the Khilkhet-Badda interchange, signaling a structural shift in urban mobility for 22 million residents.",
    excerptBn:
      "খিলক্ষেত-বাড্ডা ইন্টারচেঞ্জে টুইন টানেল বোরিং মেশিনের সফল সংযোগের মধ্য দিয়ে ঢাকার প্রথম ভূগর্ভস্থ মেট্রোরেল প্রকল্প এক যুগান্তকারী মাইলফলক অর্জন করেছে।",
    content: [
      "DHAKA — Beneath the dense commercial arteries of Progoti Sarani, a 900-tonne automated tunnel-boring machine pierced through the reinforced diaphragm wall at dawn on Monday, completing the most technically complex subterranean segment of Dhaka's Mass Rapid Transit (MRT) Line-1.",
      "Project engineers from Dhaka Mass Transit Company Limited (DMTCL) and Japanese-Bangladeshi joint-venture consortia confirmed that ground-settlement sensors across 140 adjacent buildings recorded zero structural deviation—a critical benchmark in Dhaka's alluvial clay-and-sand geology.",
      "Once fully operational, the 31.24-kilometer MRT Line-1 will combine a 19.87-kilometer underground airport route with an 11.36-kilometer elevated spur to Purbachal New Town. Transport economists estimate the corridor will carry up to 800,000 passengers daily, taking more than 120,000 private vehicles and buses off surface roads.",
      "Urban planners say the real economic dividend lies in multimodal integration. At Kamalapur, MRT Line-1 will converge directly with MRT Line-6, the Padma Bridge rail link, and intercity express terminals—creating South Asia's newest high-capacity rail interchange.",
      "Commercial real estate analysts already report a 19 percent rise in transit-oriented office leasing along the Purbachal and Kuril corridors. Municipal authorities have simultaneously unveiled a pedestrian-first feeder bus framework to ensure last-mile accessibility without replicating surface congestion.",
      "With electromechanical signaling and rolling-stock deliveries scheduled to begin in late 2027, officials emphasized that transparent cost auditing and strict contractor timelines remain central to keeping the sovereign-backed venture within revised fiscal ceilings.",
    ],
    contentBn: [
      "ঢাকা — প্রগতি সরণির ব্যস্ত বাণিজ্যিক করিডোরের নিচে সোমবার ভোরে ৯০০ টন ওজনের স্বয়ংক্রিয় টানেল-বোরিং মেশিন খিলক্ষেত-বাড্ডা ইন্টারচেঞ্জের দেয়াল ভেদ করে ঢাকা মেট্রোরেল লাইন-১-এর সবচেয়ে জটিল ভূগর্ভস্থ অংশ সম্পন্ন করেছে।",
      "ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (ডিএমটিসিএল) ও জাপানি-বাংলাদেশি যৌথ প্রকৌশল দল জানিয়েছে, আশপাশের ১৪০টি ভবনে স্থাপিত সেন্সরে কোনো ভূমিধস বা কাঠামোগত বিচ্যুতি ধরা পড়েনি।",
      "পূর্ণাঙ্গভাবে চালু হলে ৩১.২৪ কিলোমিটার দীর্ঘ এই লাইন প্রতিদিন প্রায় ৮ লাখ যাত্রী পরিবহন করবে এবং হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর থেকে কমলাপুর পৌঁছাতে সময় লাগবে মাত্র ২৪ মিনিট।",
      "নগর পরিকল্পনাবিদদের মতে, কমলাপুরে লাইন-৬, পদ্মা সেতু রেল সংযোগ এবং আন্তঃনগর ট্রেনের সঙ্গে সরাসরি সমন্বয় ঢাকার অর্থনৈতিক উৎপাদনশীলতা উল্লেখযোগ্যভাবে বাড়াবে।",
    ],
    pullQuote:
      "This is not merely a transport tunnel; it is the steel spine of a polycentric, low-emission Dhaka capable of competing with Asia's premier metropolitan economies.",
    pullQuoteBn:
      "এটি কেবল একটি পরিবহন টানেল নয়; এটি কম কার্বন নিঃসরণকারী আধুনিক ও বহুমুখী ঢাকার অর্থনৈতিক মেরুদণ্ড।",
    keyTakeaways: [
      "Twin tunnel-boring machines completed the Khilkhet-Badda subterranean breakthrough with zero surface settlement.",
      "MRT Line-1 will transport 800,000 daily riders and connect Hazrat Shahjalal International Airport to Kamalapur in 24 minutes.",
      "Kamalapur Multimodal Hub will integrate MRT Line-1, Line-6, and the Padma Bridge rail corridor.",
    ],
    keyTakeawaysBn: [
      "খিলক্ষেত-বাড্ডা ভূগর্ভস্থ টানেল সংযোগ কোনো কাঠামোগত বিচ্যুতি ছাড়াই সম্পন্ন হয়েছে।",
      "লাইন-১ প্রতিদিন ৮ লাখ যাত্রী পরিবহন করবে এবং বিমানবন্দর-কমলাপুর যাতায়াতে ২৪ মিনিট লাগবে।",
      "কমলাপুর মাল্টিমোডাল হাবে মেট্রো লাইন-১, লাইন-৬ এবং পদ্মা রেল সংযোগ একীভূত হবে।",
    ],
    category: "national",
    tags: ["Dhaka Metro", "Infrastructure", "Urban Transit", "DMTCL", "Bangladesh"],
    author: AUTHORS.tanvir,
    imageUrl:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Modern rapid transit infrastructure and high-capacity rail corridors are reshaping metropolitan connectivity across Dhaka.",
    imageCaptionBn:
      "আধুনিক দ্রুতগতির রেল অবকাঠামো ঢাকাজুড়ে মহানগর যোগাযোগ ব্যবস্থায় আমূল পরিবর্তন আনছে।",
    imageCredit: "Meridian Photo Desk / File",
    publishedAt: "2026-12-07T09:50:00+06:00",
    updatedAt: "2026-12-07T10:02:00+06:00",
    readTimeMinutes: 5,
    isBreaking: true,
    isFeatured: true,
    isSpotlight: false,
    isLive: true,
    views: 48920,
    relatedSlugs: [
      "chattogram-bay-terminal-deep-sea-berths-begin-operations",
      "editorial-urban-mass-transit-highest-return-reform",
      "video-inside-dhaka-metro-line-1-tunneling",
    ],
    status: "published",
  },
  {
    id: "art-002",
    slug: "bangladesh-bank-holds-policy-rate-inflation-eases-to-two-year-low",
    title:
      "Bangladesh Bank Holds Policy Rate Steady as Headline Inflation Cools to Two-Year Low",
    titleBn:
      "দুই বছরের সর্বনিম্ন মূল্যস্ফীতি: নীতি সুদহার অপরিবর্তিত রাখল বাংলাদেশ ব্যাংক",
    subtitle:
      "Monetary Policy Committee cites stabilized foreign-exchange reserves, bumper winter harvest supplies, and disciplined liquidity management.",
    subtitleBn:
      "বৈদেশিক মুদ্রার রিজার্ভ স্থিতিশীলতা, শীতকালীন ফসলের বাম্পার সরবরাহ এবং তারল্য শৃঙ্খলার কারণে সুদহার স্থির রাখার সিদ্ধান্ত।",
    excerpt:
      "The central bank maintained its benchmark repo rate while signaling a calibrated easing cycle in the first half of 2027 if food inflation remains below 6.5 percent.",
    excerptBn:
      "খাদ্য মূল্যস্ফীতি ৬.৫ শতাংশের নিচে থাকলে ২০২৭ সালের প্রথমার্ধে সুদহার কমানোর ইঙ্গিত দিয়েছে কেন্দ্রীয় ব্যাংক।",
    content: [
      "DHAKA — Bangladesh Bank's Monetary Policy Committee (MPC) voted unanimously on Monday to keep its benchmark policy rate unchanged, pointing to a sustained moderation in consumer price inflation and stronger external sector buffers.",
      "Fresh data from the Bangladesh Bureau of Statistics showed headline inflation easing to 6.18 percent in November—its lowest reading in 24 months—driven by lower wholesale grain prices and reduced logistics bottlenecks across northern agricultural districts.",
      "Gross foreign exchange reserves under the IMF's BPM6 accounting framework rose for the fifth consecutive month, buoyed by record remittance inflows through formal banking channels and an 11.4 percent rebound in non-traditional exports.",
      "Commercial bank treasurers welcomed the central bank's forward guidance. Bond yields on 5-year and 10-year Treasury instruments tightened by 18 basis points within hours of the policy briefing, signaling renewed institutional confidence.",
      "Economists cautioned, however, that energy tariff rationalization and private-sector credit growth must be balanced carefully so small and medium manufacturers can finance working capital without reigniting demand-pull pressures.",
    ],
    contentBn: [
      "ঢাকা — ভোক্তা মূল্যস্ফীতি ধারাবাহিকভাবে কমে আসা এবং বৈদেশিক মুদ্রার রিজার্ভ শক্তিশালী হওয়ায় বাংলাদেশ ব্যাংকের মুদ্রানীতি কমিটি নীতি সুদহার অপরিবর্তিত রাখার সর্বসম্মত সিদ্ধান্ত নিয়েছে।",
      "বিবিএস-এর তথ্য অনুযায়ী নভেম্বরে সার্বিক মূল্যস্ফীতি ৬.১৮ শতাংশে নেমে এসেছে, যা গত ২৪ মাসের মধ্যে সর্বনিম্ন।",
      "বৈধ ব্যাংকিং চ্যানেলে রেমিট্যান্স প্রবাহ বৃদ্ধি এবং অপ্রচলিত খাতে রপ্তানি ১১.৪ শতাংশ বাড়ায় টানা পঞ্চম মাসের মতো রিজার্ভ বেড়েছে।",
    ],
    pullQuote:
      "Price stability is the foundation of sustainable investment; we will ease only when disinflation is firmly anchored.",
    pullQuoteBn:
      "টেকসই বিনিয়োগের ভিত্তি হলো মূল্যস্থিতিশীলতা; মূল্যস্ফীতি পুরোপুরি নিয়ন্ত্রণে এলেই আমরা শিথিলতায় যাব।",
    keyTakeaways: [
      "Headline inflation dropped to 6.18% in November, a 24-month low.",
      "BPM6 foreign exchange reserves climbed for the fifth straight month.",
      "Treasury yields fell 18 bps following the central bank's steady-rate announcement.",
    ],
    keyTakeawaysBn: [
      "নভেম্বরে সার্বিক মূল্যস্ফীতি ২৪ মাসের সর্বনিম্ন ৬.১৮ শতাংশে নেমেছে।",
      "টানা পঞ্চম মাসের মতো বিপিএম৬ রিজার্ভ বৃদ্ধি পেয়েছে।",
      "মুদ্রানীতি ঘোষণার পর ট্রেজারি বন্ডের ইয়েল্ড ১৮ বেসিস পয়েন্ট কমেছে।",
    ],
    category: "business",
    tags: ["Bangladesh Bank", "Inflation", "Monetary Policy", "Economy"],
    author: AUTHORS.nusrat,
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Financial district towers in Motijheel, Dhaka, where commercial banks reacted positively to steady monetary guidance.",
    imageCaptionBn: "মতিঝিল বাণিজ্যিক এলাকা; কেন্দ্রীয় ব্যাংকের সিদ্ধান্তে ব্যাংকিং খাতে ইতিবাচক সাড়া।",
    imageCredit: "Meridian Business Desk",
    publishedAt: "2026-12-07T09:20:00+06:00",
    updatedAt: "2026-12-07T09:45:00+06:00",
    readTimeMinutes: 4,
    isBreaking: true,
    isFeatured: false,
    isSpotlight: false,
    views: 34210,
    status: "published",
  },
  {
    id: "art-003",
    slug: "south-asian-clean-energy-grid-accord-signed-in-kathmandu",
    title:
      "Bangladesh, Nepal, and Bhutan Sign Landmark Cross-Border Hydropower Grid Pact",
    titleBn:
      "বাংলাদেশ, নেপাল ও ভুটানের মধ্যে ঐতিহাসিক আন্তঃসীমান্ত জলবিদ্যুৎ গ্রিড চুক্তি স্বাক্ষরিত",
    subtitle:
      "Trilateral transmission corridor will deliver 1,800 MW of zero-carbon Himalayan hydropower to Bangladesh's national grid by 2029.",
    subtitleBn:
      "ত্রিপক্ষীয় সঞ্চালন করিডোরের মাধ্যমে ২০২৯ সালের মধ্যে বাংলাদেশের জাতীয় গ্রিডে যুক্ত হবে ১,৮০০ মেগাওয়াট জলবিদ্যুৎ।",
    excerpt:
      "Energy ministers finalized a 25-year wheeling and settlement framework that lowers Bangladesh's peak summer import costs while accelerating regional decarbonization.",
    excerptBn:
      "২৫ বছর মেয়াদী এই বিদ্যুৎ সঞ্চালন চুক্তি বাংলাদেশের গ্রীষ্মকালীন জ্বালানি আমদানি ব্যয় কমিয়ে আঞ্চলিক নবায়নযোগ্য শক্তি ব্যবহারে নতুন অধ্যায় খুলবে।",
    content: [
      "KATHMANDU — Energy ministers from Bangladesh, Nepal, and Bhutan signed a landmark cross-border electricity trading and transmission agreement on Monday, establishing South Asia's first multilateral clean-energy wheeling corridor.",
      "Under the 25-year accord, Bangladesh will import up to 1,800 megawatts of seasonal and firm hydropower from Himalayan run-of-the-river stations, transmitted through upgraded high-voltage direct-current (HVDC) substations.",
      "Energy economists estimate the agreement could save Dhaka more than $640 million annually in imported liquefied natural gas (LNG) during peak summer months, when electricity demand surges above 17,500 megawatts.",
      "Multilateral development banks—including the Asian Development Bank and the World Bank—have pledged $1.1 billion in concessional financing to build the twin 400kV cross-border transmission lines.",
      "Regional diplomats hailed the accord as a pragmatic template for Bay of Bengal economic integration, demonstrating that shared energy security can transcend bilateral trade friction.",
    ],
    contentBn: [
      "কাঠমান্ডু — দক্ষিণ এশিয়ার প্রথম বহুপক্ষীয় পরিবেশবান্ধব বিদ্যুৎ সঞ্চালন করিডোর প্রতিষ্ঠায় বাংলাদেশ, নেপাল ও ভুটানের জ্বালানিমন্ত্রীরা সোমবার ঐতিহাসিক চুক্তি স্বাক্ষর করেছেন।",
      "২৫ বছর মেয়াদী এই চুক্তির আওতায় হিমালয় অঞ্চলের জলবিদ্যুৎ কেন্দ্র থেকে ১,৮০০ মেগাওয়াট বিদ্যুৎ বাংলাদেশের জাতীয় গ্রিডে যুক্ত হবে।",
      "জ্বালানি অর্থনীতিবিদদের হিসাব অনুযায়ী, এর ফলে গ্রীষ্মকালীন পিক সিজনে এলএনজি আমদানিতে বাংলাদেশের বছরে ৬৪০ মিলিয়ন ডলারের বেশি সাশ্রয় হবে।",
    ],
    pullQuote:
      "Shared electrons are the most durable bridge in South Asian diplomacy—lowering emissions and energy bills simultaneously.",
    pullQuoteBn:
      "যৌথ বিদ্যুৎ গ্রিড দক্ষিণ এশীয় কূটনীতির সবচেয়ে টেকসই সেতুবন্ধন—যা একই সঙ্গে কার্বন নিঃসরণ ও জ্বালানি ব্যয় কমাবে।",
    keyTakeaways: [
      "1,800 MW of Himalayan hydropower contracted for Bangladesh's national grid by 2029.",
      "Projected annual LNG import savings exceed $640 million during summer demand peaks.",
      "ADB and World Bank commit $1.1B for 400kV cross-border HVDC transmission lines.",
    ],
    keyTakeawaysBn: [
      "২০২৯ সালের মধ্যে ১,৮০০ মেগাওয়াট হিমালয়ান জলবিদ্যুৎ জাতীয় গ্রিডে যুক্ত হবে।",
      "গ্রীষ্মকালীন এলএনজি আমদানিতে বছরে ৬৪০ মিলিয়ন ডলারের বেশি সাশ্রয়ের সম্ভাবনা।",
      "৪০০ কেভি সঞ্চালন লাইন নির্মাণে এডিবি ও বিশ্বব্যাংকের ১.১ বিলিয়ন ডলার অর্থায়ন।",
    ],
    category: "world",
    tags: ["South Asia", "Clean Energy", "Hydropower", "Diplomacy"],
    author: AUTHORS.rafiqul,
    imageUrl:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "High-voltage renewable transmission infrastructure is linking Himalayan hydropower basins to South Asian load centers.",
    imageCaptionBn:
      "উচ্চ-ভোল্টেজ সঞ্চালন অবকাঠামো হিমালয়ের জলবিদ্যুৎকে দক্ষিণ এশিয়ার বিদ্যুৎ গ্রিডে যুক্ত করছে।",
    imageCredit: "Meridian International Desk",
    publishedAt: "2026-12-07T08:40:00+06:00",
    updatedAt: "2026-12-07T09:10:00+06:00",
    readTimeMinutes: 4,
    isBreaking: true,
    isFeatured: false,
    isSpotlight: false,
    views: 29400,
    status: "published",
  },
  {
    id: "art-004",
    slug: "parliament-tables-bipartisan-digital-data-governance-charter",
    title:
      "Parliament Tables Bipartisan Digital Governance and Citizen Data Protection Charter",
    titleBn:
      "সংসদে সর্বদলীয় ডিজিটাল সুশাসন ও নাগরিক উপাত্ত সুরক্ষা সনদ উত্থাপিত",
    subtitle:
      "Proposed legislation establishes an independent Data Protection Commission with strict consent mandates for fintech, telecom, and public registries.",
    subtitleBn:
      "ফিনটেক, টেলিকম ও সরকারি তথ্যভান্ডারে নাগরিক সম্মতি বাধ্যতামূলক করে স্বাধীন উপাত্ত সুরক্ষা কমিশন গঠনের প্রস্তাব।",
    excerpt:
      "Lawmakers across party lines endorsed a modern privacy architecture modeled on global interoperability standards to unlock cross-border digital trade.",
    excerptBn:
      "আন্তঃসীমান্ত ডিজিটাল বাণিজ্য প্রসারে আন্তর্জাতিক মানদণ্ডের সঙ্গে সামঞ্জস্যপূর্ণ আধুনিক গোপনীয়তা আইন প্রণয়নে সংসদ সদস্যদের ঐকমত্য।",
    content: [
      "DHAKA — A comprehensive Digital Governance and Citizen Data Protection Charter was formally tabled in Jatiya Sangsad on Sunday, marking the culmination of 14 months of consultations with legal scholars, software exporters, and civil-rights advocates.",
      "At the centerpiece of the bill is the creation of an autonomous five-member Data Protection Commission, insulated from executive interference and empowered to audit both state databases and private commercial platforms.",
      "Unlike earlier drafts criticized for sweeping data-localization mandates, the revised charter adopts a risk-tiered cross-border transfer framework aligned with EU adequacy principles and ASEAN digital trade agreements.",
      "Industry bodies including BASIS and foreign cloud providers praised the balanced wording, noting that predictable privacy governance is essential for attracting global financial-services outsourcing and regional AI data centers.",
      "The parliamentary standing committee will hold public hearings over the next three weeks before submitting the final text for floor passage early next quarter.",
    ],
    contentBn: [
      "ঢাকা — আইনবিদ, সফটওয়্যার রপ্তানিকারক ও নাগরিক সমাজের সঙ্গে ১৪ মাসের পরামর্শ শেষে রোববার জাতীয় সংসদে ডিজিটাল সুশাসন ও নাগরিক উপাত্ত সুরক্ষা সনদ উত্থাপন করা হয়েছে।",
      "বিলের মূল অংশে পাঁচ সদস্যের একটি স্বাধীন উপাত্ত সুরক্ষা কমিশন গঠনের প্রস্তাব রাখা হয়েছে, যা সরকারি ও বেসরকারি উভয় প্ল্যাটফর্ম অডিট করতে পারবে।",
      "আন্তর্জাতিক বাণিজ্যবান্ধব এই নীতিমালা বৈশ্বিক ক্লাউড ও এআই ডেটা সেন্টার বিনিয়োগ আকর্ষণে সহায়ক হবে বলে মনে করছে তথ্যপ্রযুক্তি খাত।",
    ],
    keyTakeaways: [
      "Establishes an independent 5-member Data Protection Commission.",
      "Replaces blanket localization with risk-tiered cross-border data transfer rules.",
      "Boosts eligibility for global fintech outsourcing and sovereign cloud investment.",
    ],
    keyTakeawaysBn: [
      "পাঁচ সদস্যের স্বাধীন উপাত্ত সুরক্ষা কমিশন গঠনের বিধান।",
      "আন্তঃসীমান্ত ডেটা স্থানান্তরে ঝুঁকি-ভিত্তিক আন্তর্জাতিক মানদণ্ড অনুসরণ।",
      "বৈশ্বিক ফিনটেক ও ক্লাউড বিনিয়োগ আকর্ষণে সহায়ক কাঠামো।",
    ],
    category: "politics",
    tags: ["Parliament", "Data Privacy", "Digital Governance", "Policy"],
    author: AUTHORS.tanvir,
    imageUrl:
      "https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Lawmakers and policy advisors gather ahead of the parliamentary debate on digital rights and data interoperability.",
    imageCaptionBn: "ডিজিটাল অধিকার ও উপাত্ত সুরক্ষা বিল নিয়ে সংসদীয় বিতর্কের প্রস্তুতি।",
    imageCredit: "Meridian Political Bureau",
    publishedAt: "2026-12-07T08:15:00+06:00",
    updatedAt: "2026-12-07T08:30:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 21800,
    status: "published",
  },
  {
    id: "art-005",
    slug: "chattogram-bay-terminal-deep-sea-berths-begin-operations",
    title:
      "Chattogram Bay Terminal Deep-Sea Berths Begin Trial Operations, Cutting Turnaround Time by Half",
    titleBn:
      "চট্টগ্রাম বে-টার্মিনালের গভীর সমুদ্র বার্থে পরীক্ষামূলক কার্যক্রম শুরু, জাহাজজট কমবে অর্ধেক",
    subtitle:
      "Automated gantry cranes handle the first 6,000-TEU mother vessel directly off Patenga coast, bypassing Karnaphuli channel draft restrictions.",
    subtitleBn:
      "পতেঙ্গা উপকূলে প্রথমবারের মতো সরাসরি ৬,০০০ টিইইউ ক্ষমতার মাদার ভেসেল বার্থিং; কর্ণফুলীর নাব্যতা সংকট কাটল।",
    excerpt:
      "Exporters project annual freight savings of $450 million as direct mainline shipping routes connect Chattogram to Rotterdam, Singapore, and Jebel Ali.",
    excerptBn:
      "রটারড্যাম, সিঙ্গাপুর ও জেবেল আলীর সঙ্গে সরাসরি মেইনলাইন জাহাজ চলাচলে রপ্তানিকারকদের বছরে ৪৫০ মিলিয়ন ডলার সাশ্রয় হবে।",
    content: [
      "CHATTOGRAM — A 280-meter container vessel glided smoothly alongside Terminal-1 of the newly commissioned Chattogram Bay Terminal early Monday, ushering in a transformative era for Bangladesh's maritime logistics.",
      "For decades, the main Chattogram Port relied on tidal windows along the Karnaphuli River, capping vessel drafts at 10 meters and forcing exporters to transship cargo via Colombo or Singapore at steep surcharges.",
      "With a natural 12.5-meter navigational channel protected by an offshore breakwater, the Bay Terminal operates 24 hours a day regardless of tide—slashing average container vessel turnaround time from 54 hours to under 24 hours.",
      "Garment, pharmaceutical, and light-engineering exporters hailed the milestone, estimating direct mainline calls will trim European delivery lead times by six to eight days.",
      "Port Authority officials confirmed that an integrated rail-freight spur linking the terminal directly to Dhaka's Kamalapur Inland Container Depot will open within nine months.",
    ],
    contentBn: [
      "চট্টগ্রাম — পতেঙ্গা উপকূলে নবনির্মিত চট্টগ্রাম বে-টার্মিনালের ১ নম্বর টার্মিনালে সোমবার ভোরে ২৮০ মিটার দীর্ঘ মাদার ভেসেল বার্থিংয়ের মাধ্যমে বাংলাদেশের সমুদ্র বাণিজ্যে নতুন যুগের সূচনা হয়েছে।",
      "জোয়ার-ভাটার ওপর নির্ভরতা না থাকায় এখানে দিনরাত ২৪ ঘণ্টা জাহাজ ভিড়তে পারবে এবং গড় টার্নঅ্যারাউন্ড সময় ৫৪ ঘণ্টা থেকে কমে ২৪ ঘণ্টার নিচে নেমে আসবে।",
      "পোশাক ও ওষুধ রপ্তানিকারকদের মতে, সরাসরি ইউরোপগামী জাহাজ চলাচলের ফলে পণ্য পৌঁছানোর সময় ৬ থেকে ৮ দিন কমে যাবে।",
    ],
    keyTakeaways: [
      "24/7 tide-independent operations accommodate 6,000-TEU mainline vessels.",
      "Container turnaround time cut from 54 hours to under 24 hours.",
      "Exporters forecast $450M in annual freight and transshipment savings.",
    ],
    keyTakeawaysBn: [
      "জোয়ার-ভাটা নিরপেক্ষ ২৪ ঘণ্টা কার্যক্রমে ৬,০০০ টিইইউ মাদার ভেসেল বার্থিং।",
      "জাহাজের গড় অবস্থানকাল ৫৪ ঘণ্টা থেকে ২৪ ঘণ্টার নিচে নেমেছে।",
      "রপ্তানিকারকদের বার্ষিক ৪৫০ মিলিয়ন ডলার ফ্রেইট ব্যয় সাশ্রয়ের পূর্বাভাস।",
    ],
    category: "business",
    tags: ["Chattogram Port", "Maritime Trade", "Exports", "Logistics"],
    author: AUTHORS.nusrat,
    imageUrl:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Automated ship-to-shore cranes unload containers during trial operations at the Chattogram Bay Terminal.",
    imageCaptionBn: "চট্টগ্রাম বে-টার্মিনালে স্বয়ংক্রিয় ক্রেনের মাধ্যমে কনটেইনার খালাসের দৃশ্য।",
    imageCredit: "Meridian Chattogram Bureau",
    publishedAt: "2026-12-07T07:30:00+06:00",
    updatedAt: "2026-12-07T08:00:00+06:00",
    readTimeMinutes: 5,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 38120,
    status: "published",
  },
  {
    id: "art-006",
    slug: "sundarbans-blue-carbon-satellite-monitoring-investigation",
    title:
      "SPECIAL INVESTIGATION: Inside the Satellite Shield Protecting the Sundarbans' $2.4 Billion Blue-Carbon Canopy",
    titleBn:
      "বিশেষ অনুসন্ধান: সুন্দরবনের ২.৪ বিলিয়ন ডলারের ব্লু-কার্বন রক্ষায় স্যাটেলাইট নজরদারি",
    subtitle:
      "How hyperspectral imaging, coastal community rangers, and verified carbon credits are turning the world's largest mangrove forest into a self-funding climate fortress.",
    subtitleBn:
      "হাইপারস্পেকট্রাল ইমেজিং, উপকূলীয় কমিউনিটি রেঞ্জার এবং কার্বন ক্রেডিট যেভাবে বিশ্বের বৃহত্তম ম্যানগ্রোভ বনকে সুরক্ষা দিচ্ছে।",
    excerpt:
      "A three-month Meridian field investigation across Khulna and Satkhira reveals how real-time AI acoustic sensors and blue-carbon finance are halting illegal logging while lifting 40,000 coastal households.",
    excerptBn:
      "খুলনা ও সাতক্ষীরায় মেরিডিয়ানের তিন মাসের মাঠ অনুসন্ধানে উঠে এসেছে কীভাবে এআই সেন্সর ও ব্লু-কার্বন অর্থায়ন বন উজাড় রোধের পাশাপাশি ৪০ হাজার উপকূলীয় পরিবারকে স্বাবলম্বী করছে।",
    content: [
      "KHULNA — Just before sunrise along the Pasur River, forest ranger Mizanur Rahman checks a ruggedized tablet displaying a live satellite heat-map of the Sundarbans' western range. Within minutes, an acoustic buoy moored three kilometers deeper inside the creeks flags an unauthorized motorized trawler.",
      "Over the past eighteen months, this quiet fusion of orbital earth observation and community-led conservation has reduced illegal timber extraction by 68 percent across the 6,017-square-kilometer mangrove ecosystem.",
      "Beyond biodiversity, scientists at the Bangladesh Space Research and Remote Sensing Organization (SPARRSO) and international climate partners have completed the first high-resolution biomass audit of the forest. Their findings confirm that the Sundarbans sequesters more than 160 million metric tonnes of carbon—worth an estimated $2.4 billion in sovereign blue-carbon resilience value.",
      "Crucially, a new revenue-sharing trust ensures that 65 percent of verified blue-carbon proceeds flow directly into cyclone-resilient housing, solar desalination units, and sustainable honey and crab cooperatives for 40,000 fringe-village families.",
      "Yet challenges persist: rising salinity along upstream distributaries threatens Sundari tree regeneration in the southern compartments. Hydrologists interviewed by The Bengal Meridian stress that restoring dry-season freshwater flows remains indispensable alongside technological surveillance.",
    ],
    contentBn: [
      "খুলনা — পশুর নদীর তীরে সূর্যোদয়ের আগে ফরেস্ট রেঞ্জার মিজানুর রহমান তার ট্যাবলেটে সুন্দরবনের পশ্চিম রেঞ্জের লাইভ স্যাটেলাইট হিট-ম্যাপ পরীক্ষা করছেন। কয়েক মিনিটের মধ্যেই এআই অ্যাকোস্টিক সেন্সরে অবৈধ ট্রলারের সংকেত ধরা পড়ে।",
      "গত ১৮ মাসে স্যাটেলাইট পর্যবেক্ষণ ও কমিউনিটি-ভিত্তিক সংরক্ষণ উদ্যোগের ফলে সুন্দরবনে অবৈধ কাঠ পাচার ৬৮ শতাংশ কমেছে।",
      "ব্লু-কার্বন অর্থায়নের ৬৫ শতাংশ সরাসরি উপকূলীয় ৪০ হাজার পরিবারের ঘূর্ণিঝড়-সহনশীল আবাসন ও টেকসই জীবিকায় ব্যয় করা হচ্ছে।",
    ],
    pullQuote:
      "When coastal communities become the primary shareholders of carbon conservation, the forest gains 40,000 dedicated guardians overnight.",
    pullQuoteBn:
      "উপকূলীয় জনগোষ্ঠী যখন বন সংরক্ষণের সরাসরি অংশীদার হয়, তখন সুন্দরবন রাতারাতি ৪০ হাজার নিবেদিতপ্রাণ প্রহরী পায়।",
    keyTakeaways: [
      "Illegal logging incidents fell 68% following deployment of satellite and acoustic monitoring.",
      "High-resolution biomass audit values the Sundarbans' blue-carbon stock at $2.4 billion.",
      "65% of verified conservation finance directly funds 40,000 coastal households.",
    ],
    keyTakeawaysBn: [
      "স্যাটেলাইট ও অ্যাকোস্টিক নজরদারিতে অবৈধ কাঠ কাটা ৬৮ শতাংশ কমেছে।",
      "উচ্চ-রেজ্যুলেশন জরিপে সুন্দরবনের ব্লু-কার্বন সম্পদের মূল্য ২.৪ বিলিয়ন ডলার নির্ধারিত হয়েছে।",
      "সংরক্ষণ তহবিলের ৬৫ শতাংশ সরাসরি উপকূলীয় ৪০ হাজার পরিবারের উন্নয়নে ব্যয় হচ্ছে।",
    ],
    category: "national",
    tags: ["Sundarbans", "Climate Change", "Blue Carbon", "Investigation"],
    author: AUTHORS.anika,
    imageUrl:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Dense mangrove waterways of the Sundarbans, now monitored by hyperspectral satellites and community rangers.",
    imageCaptionBn: "সুন্দরবনের ঘন ম্যানগ্রোভ বনাঞ্চল; বর্তমানে স্যাটেলাইট ও কমিউনিটি রেঞ্জারদের নজরদারিতে।",
    imageCredit: "Anika Tabassum / The Bengal Meridian",
    publishedAt: "2026-12-06T19:00:00+06:00",
    updatedAt: "2026-12-07T07:00:00+06:00",
    readTimeMinutes: 7,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: true,
    views: 44100,
    status: "published",
  },
  {
    id: "art-007",
    slug: "dhaka-semiconductor-design-startups-eye-1-billion-export-mark",
    title:
      "Inside Dhaka's Silicon Ambition: How Local Semiconductor Design Houses Are Eyeing a $1 Billion Export Frontier",
    titleBn:
      "ঢাকার সিলিকন স্বপ্ন: দেশীয় সেমিকন্ডাক্টর ডিজাইন হাউসগুলোর ১ বিলিয়ন ডলার রপ্তানির লক্ষ্য",
    subtitle:
      "From RISC-V verification labs in Banani to VLSI partnerships with Tokyo and Silicon Valley, Bangladeshi chip engineers are moving decisively up the global value chain.",
    subtitleBn:
      "বনানীর আরআইএসসি-ভি ভেরিফিকেশন ল্যাব থেকে টোকিও ও সিলিকন ভ্যালির অংশীদারিত্ব—বৈশ্বিক চিপ শিল্পে বাংলাদেশের শক্তিশালী অবস্থান।",
    excerpt:
      "With more than 1,600 specialized VLSI engineers now operating across Dhaka and Sylhet, Bangladesh's fabless chip-design sector has tripled export revenues in 36 months.",
    excerptBn:
      "ঢাকা ও সিলেটে ১,৬০০-এর বেশি ভিএলএসআই প্রকৌশলী নিয়ে বাংলাদেশের ফ্যাবলেস চিপ-ডিজাইন খাত তিন বছরে রপ্তানি আয় তিনগুণ করেছে।",
    content: [
      "DHAKA — On the twelfth floor of a quiet glass tower in Banani, a team of forty electrical engineers runs formal verification simulations on a 3-nanometer automotive AI accelerator destined for a Japanese automaker.",
      "While Bangladesh's export identity remains anchored in apparel, a high-margin cohort of fabless semiconductor design and verification firms is quietly rewriting the country's technological trajectory.",
      "Industry disclosures compiled by The Bengal Meridian show that Bangladeshi semiconductor design exports crossed $185 million this fiscal year—up threefold from three years ago—with an industry roadmap targeting $1 billion by 2031.",
      "University labs at BUET, Dhaka University, and SUST have overhauled microelectronics curricula, partnering with global Electronic Design Automation (EDA) vendors to give undergraduates cloud-hosted tape-out access.",
      "Founders say the next leap requires targeted R&D tax credits and a national chip-testing and packaging facility—moves currently under review by the Ministry of ICT and the Bangladesh Investment Development Authority.",
    ],
    contentBn: [
      "ঢাকা — বনানীর একটি বহুতল ভবনে চল্লিশজন তড়িৎ প্রকৌশলী জাপানি অটোমোবাইল নির্মাতার জন্য ৩-ন্যানোমিটার অটোমোটিভ এআই অ্যাক্সিলারেটরের ফরমাল ভেরিফিকেশন পরিচালনা করছেন।",
      "পোশাক শিল্পের বাইরে বাংলাদেশের ফ্যাবলেস সেমিকন্ডাক্টর ডিজাইন খাত চলতি অর্থবছরে ১৮৫ মিলিয়ন ডলার রপ্তানি অতিক্রম করেছে এবং ২০৩১ সালের মধ্যে ১ বিলিয়ন ডলারের লক্ষ্য নির্ধারণ করেছে।",
      "বুয়েট, ঢাকা বিশ্ববিদ্যালয় ও শাবিপ্রবির ল্যাবগুলো আন্তর্জাতিক ইডিএ প্রতিষ্ঠানের সঙ্গে যুক্ত হয়ে দক্ষ চিপ প্রকৌশলী তৈরি করছে।",
    ],
    pullQuote:
      "We do not need a $20 billion fab to win in semiconductors—design, verification, and packaging are pure brainpower industries where Bangladesh excels.",
    pullQuoteBn:
      "সেমিকন্ডাক্টরে সফল হতে ২০ বিলিয়ন ডলারের ফ্যাব জরুরি নয়—ডিজাইন ও ভেরিফিকেশন সম্পূর্ণ মেধাভিত্তিক খাত, যেখানে বাংলাদেশের প্রকৌশলীরা অসাধারণ।",
    keyTakeaways: [
      "Bangladesh's fabless semiconductor exports reached $185M, tripling in 36 months.",
      "Over 1,600 VLSI and verification engineers serve clients in Japan, the US, and Europe.",
      "Joint university-EDA cloud tape-out labs are scaling talent pipelines.",
    ],
    keyTakeawaysBn: [
      "৩৬ মাসে ফ্যাবলেস সেমিকন্ডাক্টর রপ্তানি তিনগুণ বেড়ে ১৮৫ মিলিয়ন ডলারে পৌঁছেছে।",
      "১,৬০০-এর বেশি ভিএলএসআই প্রকৌশলী জাপান, যুক্তরাষ্ট্র ও ইউরোপে কাজ করছেন।",
      "বিশ্ববিদ্যালয় ও বৈশ্বিক ইডিএ প্রতিষ্ঠানের যৌথ ল্যাবে দক্ষ জনশক্তি তৈরি হচ্ছে।",
    ],
    category: "tech",
    tags: ["Semiconductors", "VLSI", "Tech Exports", "Startups", "Dhaka"],
    author: AUTHORS.sadia,
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Microelectronics verification labs in Dhaka are designing next-generation silicon subsystems for global OEMs.",
    imageCaptionBn: "ঢাকার মাইক্রোইলেকট্রনিক্স ভেরিফিকেশন ল্যাবে আধুনিক চিপ ডিজাইন কার্যক্রম।",
    imageCredit: "Meridian Tech Desk",
    publishedAt: "2026-12-06T16:45:00+06:00",
    updatedAt: "2026-12-07T06:30:00+06:00",
    readTimeMinutes: 6,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: true,
    views: 36500,
    status: "published",
  },
  {
    id: "art-008",
    slug: "jamdani-weavers-digital-provenance-global-luxury-markets",
    title:
      "Looms of the Shitalakshya: How Jamdani Master Weavers Are Capturing Direct Global Luxury Value",
    titleBn:
      "শীতলক্ষ্যার তাঁত: ডিজিটাল প্রোভেন্যান্সের মাধ্যমে বিশ্ব বিলাসবহুল বাজারে জামদানি কারিগরদের সরাসরি প্রবেশ",
    subtitle:
      "Cryptographic weave certificates and artisan-owned design collectives in Narayanganj are tripling weaver incomes while preserving 300-year-old motifs.",
    subtitleBn:
      "নারায়ণগঞ্জের কারিগরদের সমবায় ও ডিজিটাল সত্যায়ন সনদের ফলে ৩০০ বছরের ঐতিহ্য রক্ষার পাশাপাশি আয় বেড়েছে তিনগুণ।",
    excerpt:
      "For generations, middlemen captured up to 70 percent of a Jamdani saree's retail price. A new generation of Narayanganj artisans is rewriting that equation with verifiable heritage tags.",
    excerptBn:
      "প্রজন্মের পর প্রজন্ম মধ্যস্বত্বভোগীরা জামদানির মূল মুনাফা নিয়ে যেত; এবার নারায়ণগঞ্জের তরুণ তাঁতিরা সরাসরি বৈশ্বিক ক্রেতাদের কাছে পৌঁছাচ্ছেন।",
    content: [
      "NARAYANGANJ — Along the misty banks of the Shitalakshya River in Rupganj, master weaver Harun-or-Rashid threads a 250-count unbleached cotton weft by hand, guided purely by memory of a geometric 'Panna Hajar' floral motif.",
      "What sets this six-month heirloom apart from earlier decades is a tiny woven NFC provenance tag sewn discreetly into the selvedge. When scanned by a buyer in London, Tokyo, or New York, it displays the weaver's portrait, loom coordinates, cotton count, and exact hours of craftsmanship.",
      "Launched by an artisan-led cooperative alongside Dhaka textile historians, the Digital Heritage Registry has enabled 1,200 weaver families to sell directly to international couture houses and museum boutiques—tripling net household earnings.",
      "Equally vital, young artisans who had begun abandoning the loom for factory shifts are returning to Rupganj, drawn by fair wages, design attribution, and global recognition of UNESCO-listed Intangible Cultural Heritage.",
    ],
    contentBn: [
      "নারায়ণগঞ্জ — রূপগঞ্জে শীতলক্ষ্যা নদীর তীরে মাস্টার তাঁতি হারুন-অর-রশিদ ২৫০ কাউন্টের মিহি সুতায় বুনছেন ঐতিহ্যবাহী 'পান্না হাজার' নকশার জামদানি।",
      "শাড়ির পাড়ে যুক্ত ক্ষুদ্র এনএফসি ডিজিটাল ট্যাগ স্ক্যান করলেই লন্ডন, টোকিও বা নিউইয়র্কের ক্রেতারা দেখতে পাচ্ছেন কারিগরের পরিচয়, তাঁতের অবস্থান এবং বুননের সময়কাল।",
      "এর ফলে রূপগঞ্জের ১,২০০ তাঁতি পরিবার সরাসরি আন্তর্জাতিক ফ্যাশন হাউসে পণ্য বিক্রি করে তিনগুণ বেশি আয় করছেন।",
    ],
    keyTakeaways: [
      "Artisan-owned Jamdani collectives have tripled weaver incomes via direct-to-global sales.",
      "NFC provenance tags verify authentic handloom craftsmanship and combat machine-made imitations.",
      "Younger artisans in Rupganj are returning to heritage weaving.",
    ],
    keyTakeawaysBn: [
      "কারিগর-মালিকানাধীন সমবায়ের মাধ্যমে সরাসরি বৈশ্বিক বিক্রিতে তাঁতিদের আয় তিনগুণ বেড়েছে।",
      "এনএফসি প্রোভেন্যান্স ট্যাগ আসল হাতে বোনা জামদানির সত্যতা নিশ্চিত করছে।",
      "ন্যায্য পারিশ্রমিক ও স্বীকৃতিতে তরুণ প্রজন্ম আবার ঐতিহ্যবাহী তাঁতে ফিরছে।",
    ],
    category: "culture",
    tags: ["Jamdani", "Heritage", "Textiles", "Culture", "Artisans"],
    author: AUTHORS.anika,
    imageUrl:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Intricate handloom textile traditions of Bengal are finding new global patronage through authenticated provenance.",
    imageCaptionBn: "ডিজিটাল সত্যায়নের মাধ্যমে বাংলার ঐতিহ্যবাহী হস্তশিল্প বিশ্বদরবারে নতুন মর্যাদা পাচ্ছে।",
    imageCredit: "Meridian Culture Desk",
    publishedAt: "2026-12-06T14:20:00+06:00",
    updatedAt: "2026-12-06T18:00:00+06:00",
    readTimeMinutes: 5,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: true,
    views: 27840,
    status: "published",
  },
  {
    id: "art-009",
    slug: "bangladesh-rmg-green-factories-cross-250-leed-certified-milestone",
    title:
      "Bangladesh Apparel Sector Crosses 250 LEED-Certified Green Factories, Extending Global Sustainability Lead",
    titleBn:
      "বাংলাদেশের পোশাক খাতে ২৫০টি লিড সনদপ্রাপ্ত গ্রিন ফ্যাক্টরির বিশ্বরেকর্ড",
    subtitle:
      "Zero-liquid-discharge dyeing and rooftop solar arrays position local manufacturers ahead of the European Union's 2027 Digital Product Passport rules.",
    subtitleBn:
      "জিরো-লিকুইড-ডিসচার্জ ও রুফটপ সোলার প্রযুক্তি ইউরোপীয় ইউনিয়নের ২০২৭ সালের পরিবেশগত মানদণ্ডে বাংলাদেশকে এগিয়ে রাখছে।",
    excerpt:
      "With 104 Platinum-rated facilities, Bangladesh now hosts more than half of the world's top-scoring green garment factories, securing premium multi-year contracts from European buyers.",
    excerptBn:
      "১০৪টি প্লাটিনাম সনদপ্রাপ্ত কারখানাসহ বিশ্বের শীর্ষ পরিবেশবান্ধব পোশাক কারখানার অর্ধেকের বেশি এখন বাংলাদেশে।",
    content: [
      "GAZIPUR — Bangladesh's apparel manufacturing sector reached an unmatched global milestone this week as the U.S. Green Building Council awarded LEED Platinum certification to three newly retrofitted knitwear complexes in Gazipur and Narayanganj, pushing the national tally past 250 certified green factories.",
      "The transition is proving commercially decisive as European Union regulators finalize strict Carbon Border Adjustment and Digital Product Passport compliance frameworks taking full effect in 2027.",
      "Factory owners report that closed-loop water recycling and 4-megawatt rooftop solar installations have cut utility costs by up to 28 percent while allowing brands to audit real-time Scope 1 and Scope 2 emissions.",
      "Trade economists note that green compliance is enabling Bangladeshi exporters to pivot steadily from basic cotton tees toward technical outerwear, recycled-fiber denim, and higher-margin activewear.",
    ],
    contentBn: [
      "গাজীপুর — ইউএস গ্রিন বিল্ডিং কাউন্সিলের নতুন প্লাটিনাম সনদ অর্জনের মধ্য দিয়ে বাংলাদেশে পরিবেশবান্ধব লিড-সনদপ্রাপ্ত পোশাক কারখানার সংখ্যা ২৫০ ছাড়িয়েছে।",
      "রুফটপ সোলার ও আধুনিক পানি পুনর্ব্যবহার প্রযুক্তির ফলে জ্বালানি ব্যয় ২৮ শতাংশ কমেছে এবং ইউরোপীয় ক্রেতাদের দীর্ঘমেয়াদী ক্রয়াদেশ নিশ্চিত হচ্ছে।",
    ],
    keyTakeaways: [
      "Bangladesh surpasses 250 USGBC LEED-certified apparel factories, including 104 Platinum units.",
      "Rooftop solar and water-recycling upgrades trim factory utility expenses by up to 28%.",
      "Positions exporters ahead of 2027 EU Digital Product Passport mandates.",
    ],
    keyTakeawaysBn: [
      "১০৪টি প্লাটিনামসহ ২৫০টির বেশি লিড-সনদপ্রাপ্ত গ্রিন ফ্যাক্টরি এখন বাংলাদেশে।",
      "সোলার ও পানি পুনর্ব্যবহারে কারখানার ইউটিলিটি ব্যয় ২৮ শতাংশ কমেছে।",
      "ইউরোপীয় ইউনিয়নের ২০২৭ ডিজিটাল প্রোডাক্ট পাসপোর্টের জন্য প্রস্তুত রপ্তানি খাত।",
    ],
    category: "business",
    tags: ["RMG", "Sustainability", "LEED", "Exports", "Green Economy"],
    author: AUTHORS.nusrat,
    imageUrl:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Sustainable apparel production lines in Gazipur are setting international benchmarks in energy and water efficiency.",
    imageCaptionBn: "গাজীপুরের পরিবেশবান্ধব পোশাক কারখানাগুলো জ্বালানি ও পানি সাশ্রয়ে বৈশ্বিক মানদণ্ড স্থাপন করছে।",
    imageCredit: "Meridian Business Desk",
    publishedAt: "2026-12-07T06:45:00+06:00",
    updatedAt: "2026-12-07T07:10:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 25600,
    status: "published",
  },
  {
    id: "art-010",
    slug: "dse-dsex-rallies-telecom-pharma-q3-earnings-institutional-inflows",
    title:
      "DSEX Extends Four-Session Winning Streak as Telecom and Pharma Earnings Lift Institutional Volume",
    titleBn:
      "টেলিকম ও ফার্মাসিউটিক্যালস খাতের মুনাফায় টানা চতুর্থ দিন সূচক বাড়ল ডিএসইতে",
    subtitle:
      "Daily turnover crosses Tk 920 crore on Dhaka Stock Exchange as foreign portfolio funds return to high-dividend blue chips.",
    subtitleBn:
      "উচ্চ লভ্যাংশধারী ব্লু-চিপ শেয়ারে বিদেশি ও প্রাতিষ্ঠানিক বিনিয়োগকারীদের আগ্রহে লেনদেন ৯২০ কোটি টাকা ছাড়িয়েছে।",
    excerpt:
      "Strong quarterly net-margin expansion among leading pharmaceutical exporters and telecom operators propelled the benchmark DSEX index up 48.20 points.",
    excerptBn:
      "শীর্ষ ওষুধ ও টেলিকম কোম্পানির শক্তিশালী প্রান্তিক আয়ের ফলে প্রধান সূচক ডিএসইএক্স ৪৮.২০ পয়েন্ট বেড়েছে।",
    content: [
      "DHAKA — Equities on the Dhaka Stock Exchange (DSE) extended their upward momentum for a fourth consecutive trading session on Monday, with the broad DSEX index climbing 0.83 percent to close at 5,842.65 points.",
      "Market turnover jumped to Tk 924 crore—its highest level in seven weeks—led by pharmaceuticals, telecommunications, and commercial banks reporting double-digit operating profit growth for the third quarter.",
      "Brokerage strategists attributed the rally to a narrowing yield spread between fixed-income Treasury bills and dividend-paying blue-chip equities, alongside renewed net buying from Singapore- and London-based frontier-market funds.",
      "The DS30 blue-chip index outperformed the broader market, rising 0.92 percent as institutional desks accumulated export-oriented pharmaceutical leaders expanding into African and Latin American generics markets.",
    ],
    contentBn: [
      "ঢাকা — ওষুধ, টেলিকম ও ব্যাংক খাতের শক্তিশালী তৃতীয় প্রান্তিক আয়ের প্রভাবে সোমবার ঢাকা স্টক এক্সচেঞ্জে (ডিএসই) টানা চতুর্থ কার্যদিবস সূচক বেড়েছে।",
      "ডিএসইএক্স সূচক ৪৮.২০ পয়েন্ট বেড়ে ৫,৮৪২.৬৫ পয়েন্টে দাঁড়িয়েছে এবং লেনদেন ৯২৪ কোটি টাকা ছাড়িয়েছে।",
    ],
    keyTakeaways: [
      "DSEX gained 48.20 points (+0.83%) to close at 5,842.65.",
      "Daily turnover surged to a seven-week high of Tk 924 crore.",
      "Pharmaceutical exporters and telecom blue chips led institutional inflows.",
    ],
    keyTakeawaysBn: [
      "ডিএসইএক্স সূচক ৪৮.২০ পয়েন্ট বেড়ে ৫,৮৪২.৬৫ পয়েন্টে উন্নীত।",
      "সাত সপ্তাহের সর্বোচ্চ ৯২৪ কোটি টাকার লেনদেন।",
      "ওষুধ রপ্তানিকারক ও টেলিকম শেয়ারে প্রাতিষ্ঠানিক বিনিয়োগ বৃদ্ধি।",
    ],
    category: "business",
    tags: ["DSE", "Stock Market", "Pharma", "Telecom", "Equities"],
    author: AUTHORS.nusrat,
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Equity trading desks in Dhaka saw renewed institutional buying across pharmaceuticals and telecommunications.",
    imageCaptionBn: "ঢাকার পুঁজিবাজারে ফার্মা ও টেলিকম শেয়ারে প্রাতিষ্ঠানিক বিনিয়োগের জোয়ার।",
    imageCredit: "Meridian Markets",
    publishedAt: "2026-12-07T06:15:00+06:00",
    updatedAt: "2026-12-07T06:30:00+06:00",
    readTimeMinutes: 3,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 19840,
    status: "published",
  },
  {
    id: "art-011",
    slug: "remittance-inflows-hit-monthly-record-via-instant-fintech-corridors",
    title:
      "Remittance Inflows Reach $2.68 Billion Monthly High as Instant Fintech Corridors Slash Transfer Fees",
    titleBn:
      "তাৎক্ষণিক ফিনটেক চ্যানেলে রেমিট্যান্সে ২.৬৮ বিলিয়ন ডলারের মাসিক রেকর্ড",
    subtitle:
      "Zero-fee mobile wallet settlements from Gulf and European corridors bring informal hundi spreads near zero.",
    subtitleBn:
      "মধ্যপ্রাচ্য ও ইউরোপ থেকে মোবাইল ওয়ালেটে তাৎক্ষণিক নিষ্পত্তির ফলে বৈধ চ্যানেলে প্রবাসী আয় বেড়েছে।",
    excerpt:
      "Expatriate Bangladeshi workers remitted a record $2.68 billion last month as competitive exchange rates and instant mobile-banking payouts reshaped formal inflows.",
    excerptBn:
      "প্রতিযোগিতামূলক বিনিময় হার ও তাৎক্ষণিক মোবাইল ব্যাংকিং সেবার কারণে গত মাসে রেকর্ড ২.৬৮ বিলিয়ন ডলার রেমিট্যান্স এসেছে।",
    content: [
      "DHAKA — Inward remittances from Bangladeshi expatriates surged to an all-time monthly record of $2.68 billion in November, strengthening commercial bank dollar liquidity and easing import-settlement queues.",
      "Central bank officials credited market-aligned exchange rates and direct API partnerships between Bangladeshi mobile financial services (MFS) and licensed remittance fintechs in the UAE, Saudi Arabia, the UK, and Malaysia.",
      "Workers now send funds directly to rural family wallets in under forty seconds at sub-1 percent total cost, eliminating the price advantage long enjoyed by informal hundi brokers.",
    ],
    contentBn: [
      "ঢাকা — নভেম্বরে প্রবাসী বাংলাদেশিরা রেকর্ড ২.৬৮ বিলিয়ন ডলার রেমিট্যান্স পাঠিয়েছেন, যা ব্যাংকিং খাতে ডলার তারল্য উল্লেখযোগ্যভাবে বাড়িয়েছে।",
      "বাজারভিত্তিক বিনিময় হার এবং মধ্যপ্রাচ্য ও ইউরোপের ফিনটেক প্ল্যাটফর্মের সঙ্গে দেশীয় মোবাইল ব্যাংকিংয়ের সরাসরি সংযোগে এই প্রবৃদ্ধি এসেছে।",
    ],
    keyTakeaways: [
      "Monthly remittance hit a record $2.68 billion in November.",
      "Instant wallet settlement under 40 seconds narrowed informal exchange spreads.",
      "Strengthened dollar liquidity accelerated industrial raw-material LC clearances.",
    ],
    keyTakeawaysBn: [
      "নভেম্বরে রেকর্ড ২.৬৮ বিলিয়ন ডলার প্রবাসী আয় এসেছে।",
      "৪০ সেকেন্ডের মধ্যে মোবাইল ওয়ালেটে টাকা পৌঁছানোয় হুন্ডি প্রবণতা কমেছে।",
      "ডলার তারল্য বাড়ায় শিল্পের কাঁচামাল আমদানির এলসি নিষ্পত্তি দ্রুততর হয়েছে।",
    ],
    category: "business",
    tags: ["Remittance", "Fintech", "Banking", "Forex"],
    author: AUTHORS.nusrat,
    imageUrl:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Instant mobile remittance corridors have transformed how expatriate earnings flow into Bangladesh's rural economy.",
    imageCaptionBn: "তাৎক্ষণিক মোবাইল ফিনটেক করিডোর প্রবাসী আয় প্রবাহে বৈপ্লবিক পরিবর্তন এনেছে।",
    imageCredit: "Meridian Business Desk",
    publishedAt: "2026-12-06T20:10:00+06:00",
    updatedAt: "2026-12-06T21:00:00+06:00",
    readTimeMinutes: 3,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 17620,
    status: "published",
  },
  {
    id: "art-012",
    slug: "asean-bay-of-bengal-maritime-trade-corridor-customs-harmonization",
    title:
      "ASEAN and Bay of Bengal Economies Launch Digital Customs Window to Accelerate Maritime Trade",
    titleBn:
      "সমুদ্র বাণিজ্য ত্বরান্বিত করতে আসিয়ান ও বঙ্গোপসাগরীয় দেশগুলোর ডিজিটাল কাস্টমস উইন্ডো চালু",
    subtitle:
      "Paperless bills of lading between Chattogram, Penang, Laem Chabang, and Singapore aim to cut regional port clearance delays by 40 percent.",
    subtitleBn:
      "চট্টগ্রাম, পেনাং, লায়েম চাবাং ও সিঙ্গাপুর বন্দরের মধ্যে কাগজবিহীন কাস্টমস প্রক্রিয়ায় পণ্য খালাসের সময় ৪০ শতাংশ কমবে।",
    excerpt:
      "Trade ministers from seven maritime nations unveiled an interoperable single-window customs ledger linking South and Southeast Asian supply chains.",
    excerptBn:
      "দক্ষিণ ও দক্ষিণ-পূর্ব এশিয়ার সরবরাহ শৃঙ্খল জোরদার করতে সাতটি সমুদ্র তীরবর্তী দেশ অভিন্ন ডিজিটাল কাস্টমস ব্যবস্থা চালু করেছে।",
    content: [
      "SINGAPORE — Senior trade delegates from BIMSTEC and ASEAN maritime hubs formally activated a shared Digital Maritime Customs Window on Sunday, allowing exporters to clear origin certificates and phytosanitary permits before vessels even depart port.",
      "With intra-regional trade between South Asia and Southeast Asia projected to exceed $220 billion by 2028, logistics executives have long cited fragmented customs paperwork as the single biggest non-tariff barrier.",
      "For Bangladesh, seamless digital customs integration with Singapore, Malaysia, and Thailand opens faster access for pharmaceuticals, processed foods, and electronics components entering ASEAN value chains.",
    ],
    contentBn: [
      "সিঙ্গাপুর — বিমসটেক ও আসিয়ানভুক্ত সমুদ্রবন্দরগুলোর মধ্যে যৌথ ডিজিটাল কাস্টমস উইন্ডো চালু হয়েছে, যার ফলে জাহাজ ছাড়ার আগেই পণ্য খালাসের ছাড়পত্র মিলবে।",
      "এর মাধ্যমে বাংলাদেশের ওষুধ, প্রক্রিয়াজাত খাদ্য ও ইলেকট্রনিক্স পণ্য দক্ষিণ-পূর্ব এশিয়ার বাজারে আরও দ্রুত প্রবেশ করতে পারবে।",
    ],
    keyTakeaways: [
      "Seven maritime economies link ports via paperless Digital Customs Window.",
      "Expected to cut cross-border port clearance delays by up to 40%.",
      "Boosts Bangladesh-ASEAN trade in pharmaceuticals and light manufacturing.",
    ],
    keyTakeawaysBn: [
      "সাতটি দেশের সমুদ্রবন্দর কাগজবিহীন ডিজিটাল কাস্টমস নেটওয়ার্কে যুক্ত হয়েছে।",
      "আন্তঃসীমান্ত বন্দর খালাসে বিলম্ব ৪০ শতাংশ কমার আশা।",
      "আসিয়ান বাজারে বাংলাদেশের ওষুধ ও হালকা প্রকৌশল পণ্যের রপ্তানি বাড়বে।",
    ],
    category: "world",
    tags: ["ASEAN", "BIMSTEC", "Trade", "Maritime", "Geopolitics"],
    author: AUTHORS.rafiqul,
    imageUrl:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Container hubs across the Bay of Bengal and Malacca Strait are adopting unified digital trade documentation.",
    imageCaptionBn: "বঙ্গোপসাগর ও মালাক্কা প্রণালীর বন্দরগুলোতে অভিন্ন ডিজিটাল বাণিজ্য নথিপত্র চালু হচ্ছে।",
    imageCredit: "Meridian World Desk",
    publishedAt: "2026-12-06T18:30:00+06:00",
    updatedAt: "2026-12-06T19:00:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 22310,
    status: "published",
  },
  {
    id: "art-013",
    slug: "eu-finalizes-cross-border-ai-safety-foundation-model-audit-rules",
    title:
      "European Union Finalizes Cross-Border AI Safety Audit Rules for Frontier Foundation Models",
    titleBn:
      "ফ্রন্টিয়ার এআই মডেলের জন্য ইউরোপীয় ইউনিয়নের আন্তঃসীমান্ত নিরাপত্তা অডিট বিধিমালা চূড়ান্ত",
    subtitle:
      "New compliance protocols require independent red-teaming, energy disclosures, and multilingual bias testing before enterprise deployment in Europe.",
    subtitleBn:
      "ইউরোপে এন্টারপ্রাইজ পর্যায়ে ব্যবহারের আগে স্বাধীন রেড-টিমিং, জ্বালানি ব্যবহারের তথ্য ও বহুভাষিক নিরপেক্ষতা পরীক্ষা বাধ্যতামূলক।",
    excerpt:
      "Brussels published its binding technical code for general-purpose AI providers, setting a de facto global benchmark watched closely by Asian and North American tech hubs.",
    excerptBn:
      "ব্রাসেলস সাধারণ-উদ্দেশ্যের এআই নির্মাতাদের জন্য বাধ্যতামূলক কারিগরি বিধিমালা প্রকাশ করেছে, যা বৈশ্বিক প্রযুক্তি খাতে নতুন মানদণ্ড স্থাপন করছে।",
    content: [
      "BRUSSELS — The European AI Office published its final enforcement handbook for frontier foundation models on Monday, establishing standardized third-party safety evaluations and compute-energy transparency reports.",
      "Under the rules, developers deploying high-impact AI systems across banking, healthcare, and public administration must document training-data provenance and demonstrate resilience against adversarial prompt-injection attacks.",
      "Legal analysts in Dhaka and Singapore noted that software exporters serving European enterprise clients will benefit from early alignment, as compliance-ready AI engineering becomes a premium global differentiator.",
    ],
    contentBn: [
      "ব্রাসেলস — ইউরোপীয় এআই অফিস ফ্রন্টিয়ার ফাউন্ডেশন মডেলের জন্য চূড়ান্ত নিরাপত্তা অডিট নির্দেশিকা প্রকাশ করেছে।",
      "ব্যাংকিং, স্বাস্থ্যসেবা ও জনপ্রশাসনে ব্যবহৃত এআই সিস্টেমের জন্য ডেটা স্বচ্ছতা এবং সাইবার নিরাপত্তা পরীক্ষা বাধ্যতামূলক করা হয়েছে।",
    ],
    keyTakeaways: [
      "EU AI Office mandates independent red-teaming for frontier foundation models.",
      "Compute energy consumption and data provenance disclosures become standard.",
      "Creates new compliance-engineering demand for South Asian software exporters.",
    ],
    keyTakeawaysBn: [
      "ফ্রন্টিয়ার এআই মডেলের জন্য স্বাধীন নিরাপত্তা অডিট বাধ্যতামূলক।",
      "জ্বালানি ব্যবহার ও ডেটা উৎসের স্বচ্ছ প্রতিবেদন দাখিল করতে হবে।",
      "দক্ষিণ এশিয়ার সফটওয়্যার রপ্তানিকারকদের জন্য কমপ্লায়েন্স ইঞ্জিনিয়ারিংয়ে নতুন সুযোগ।",
    ],
    category: "world",
    tags: ["AI Regulation", "European Union", "Global Tech", "Policy"],
    author: AUTHORS.sadia,
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Global AI governance frameworks are converging around independent auditing and enterprise safety benchmarks.",
    imageCaptionBn: "বৈশ্বিক এআই শাসনব্যবস্থায় স্বাধীন নিরাপত্তা অডিট এখন প্রধান মানদণ্ড হয়ে উঠছে।",
    imageCredit: "Meridian Global Tech",
    publishedAt: "2026-12-06T15:10:00+06:00",
    updatedAt: "2026-12-06T16:00:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 24900,
    status: "published",
  },
  {
    id: "art-014",
    slug: "global-central-banks-signal-synchronized-rate-stabilization-2027",
    title:
      "Global Central Banks Signal Synchronized Rate Stabilization, Boosting Emerging Asian Bond Flows",
    titleBn:
      "বিশ্বের শীর্ষ কেন্দ্রীয় ব্যাংকগুলোর সুদহার স্থিতিশীলতার ইঙ্গিত, উদীয়মান এশীয় বাজারে বিনিয়োগ বৃদ্ধি",
    subtitle:
      "Measured policy tones from Frankfurt, Washington, and Tokyo ease sovereign borrowing spreads across South and Southeast Asia.",
    subtitleBn:
      "ফ্রাঙ্কফুর্ট, ওয়াশিংটন ও টোকিওর সংযত অবস্থানে দক্ষিণ ও দক্ষিণ-পূর্ব এশিয়ার বন্ড বাজারে বিদেশি মূলধন প্রবাহ বেড়েছে।",
    excerpt:
      "Sovereign and corporate debt issuers across emerging Asia saw borrowing costs dip to 18-month lows as global monetary authorities converged on a steady-state outlook.",
    excerptBn:
      "বৈশ্বিক মুদ্রানীতিতে স্থিতিশীলতার আভাস পাওয়ায় উদীয়মান এশিয়ার দেশগুলোর ঋণ ব্যয় ১৮ মাসের সর্বনিম্নে নেমে এসেছে।",
    content: [
      "LONDON — Emerging Asian debt markets recorded $14.2 billion in net portfolio inflows over the past four weeks after major central banks signaled an end to abrupt rate volatility heading into 2027.",
      "With global goods inflation normalized and energy markets well-supplied, institutional asset managers are rotating capital back into high-growth Asian infrastructure bonds and local-currency treasuries.",
      "Analysts say lower global benchmark yields will directly reduce external debt-servicing costs for South Asian economies financing climate-resilient ports and power grids.",
    ],
    contentBn: [
      "লন্ডন — ২০২৭ সাল নাগাদ সুদহারে অস্থিরতা কমার ইঙ্গিতে গত চার সপ্তাহে উদীয়মান এশিয়ার বন্ড বাজারে ১৪.২ বিলিয়ন ডলার নতুন বিনিয়োগ এসেছে।",
      "বৈশ্বিক সুদহার স্থিতিশীল থাকায় দক্ষিণ এশিয়ার অবকাঠামো ও জলবায়ু প্রকল্পে বিদেশি ঋণের ব্যয় কমবে বলে আশা করছেন বিশ্লেষকরা।",
    ],
    keyTakeaways: [
      "$14.2B flowed into emerging Asian bond markets in four weeks.",
      "Lower global rate volatility eases external debt-servicing pressure.",
      "Infrastructure and green sovereign bonds attract strong institutional demand.",
    ],
    keyTakeawaysBn: [
      "চার সপ্তাহে উদীয়মান এশিয়ার বন্ড বাজারে ১৪.২ বিলিয়ন ডলার বিনিয়োগ।",
      "বৈশ্বিক সুদহারের স্থিতিশীলতায় বৈদেশিক ঋণ পরিশোধের চাপ কমছে।",
      "অবকাঠামো ও গ্রিন বন্ডে প্রাতিষ্ঠানিক বিনিয়োগকারীদের আগ্রহ বেড়েছে।",
    ],
    category: "world",
    tags: ["Global Economy", "Central Banks", "Emerging Markets", "Finance"],
    author: AUTHORS.rafiqul,
    imageUrl:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Global financial capitals are signaling a calmer interest-rate horizon for emerging Asian economies.",
    imageCaptionBn: "বৈশ্বিক আর্থিক কেন্দ্রগুলো থেকে উদীয়মান এশীয় অর্থনীতির জন্য ইতিবাচক সংকেত।",
    imageCredit: "Meridian World Desk",
    publishedAt: "2026-12-06T12:00:00+06:00",
    updatedAt: "2026-12-06T13:00:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 18450,
    status: "published",
  },
  {
    id: "art-015",
    slug: "open-weight-bangla-llm-consortium-launches-sovereign-benchmark",
    title:
      "Open-Weight Bangla LLM Consortium Releases 'Bhasha-70B' for Legal, Healthcare, and Civic AI",
    titleBn:
      "আইন, স্বাস্থ্য ও নাগরিক সেবায় উন্মুক্ত বাংলা লার্জ ল্যাঙ্গুয়েজ মডেল 'ভাষা-৭০বি' উন্মোচন",
    subtitle:
      "Built by researchers across Dhaka, Kolkata, and London, the open-source model doubles accuracy on Bengali regional dialects and statutory documents.",
    subtitleBn:
      "ঢাকা, কলকাতা ও লন্ডনের গবেষকদের যৌথ উদ্যোগে তৈরি এই ওপেন-সোর্স মডেল বাংলা আঞ্চলিক ভাষা ও আইনি নথি বোঝায় দ্বিগুণ নির্ভুল।",
    excerpt:
      "A cross-border academic and startup alliance unveiled an open-weight Bengali language model trained on curated literary, judicial, and clinical corpora.",
    excerptBn:
      "সাহিত্য, বিচারিক ও চিকিৎসা তথ্যভান্ডারে প্রশিক্ষিত নতুন বাংলা লার্জ ল্যাঙ্গুয়েজ মডেলটি দেশীয় এআই অ্যাপ্লিকেশনে নতুন গতি আনবে।",
    content: [
      "DHAKA — A coalition of Bangladeshi AI labs, university computational linguistics departments, and diaspora researchers has released 'Bhasha-70B', the largest open-weight large language model purpose-built for Bangla and its regional dialects.",
      "Benchmark evaluations show the model outperforming general global models by 34 percentage points on Bengali medical triage, land-record summarization, and agricultural advisory tasks—while running efficiently on local hospital and municipal servers.",
      "The consortium released both the model weights and a transparent 40-million-document evaluation suite under a permissive license, inviting startups to build voice-first civic assistants for over 270 million Bengali speakers worldwide.",
    ],
    contentBn: [
      "ঢাকা — বাংলাদেশের এআই ল্যাব, বিশ্ববিদ্যালয়ের ভাষাবিজ্ঞান বিভাগ ও প্রবাসী গবেষকদের জোট বাংলা ভাষার সবচেয়ে বড় ওপেন-ওয়েট এআই মডেল 'ভাষা-৭০বি' প্রকাশ করেছে।",
      "চিকিৎসা পরামর্শ, ভূমিসেবা নথি বিশ্লেষণ ও কৃষি তথ্য প্রদানে মডেলটি প্রচলিত বৈশ্বিক মডেলের তুলনায় ৩৪ শতাংশ বেশি নির্ভুল ফলাফল দিয়েছে।",
    ],
    keyTakeaways: [
      "Bhasha-70B improves Bengali legal and clinical reasoning accuracy by 34%.",
      "Supports regional dialects including Sylheti, Chatgaiya, and Rajshahi speech patterns.",
      "Released with open weights for hospitals, agri-tech, and civic-tech developers.",
    ],
    keyTakeawaysBn: [
      "বাংলা আইনি ও চিকিৎসা বিশ্লেষণে নির্ভুলতা ৩৪ শতাংশ বৃদ্ধি।",
      "সিলেটি, চাটগাঁইয়া ও রাজশাহীসহ আঞ্চলিক ভাষার উন্নত সমর্থন।",
      "হাসপাতাল, কৃষি ও নাগরিক সেবার জন্য উন্মুক্ত লাইসেন্সে প্রকাশিত।",
    ],
    category: "tech",
    tags: ["Bangla AI", "LLM", "Open Source", "Innovation"],
    author: AUTHORS.sadia,
    imageUrl:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Researchers demonstrated real-time Bengali dialect speech-to-text and clinical triage powered by Bhasha-70B.",
    imageCaptionBn: "ভাষা-৭০বি মডেলের মাধ্যমে তাৎক্ষণিক বাংলা ভয়েস ও চিকিৎসা সহায়তার প্রদর্শনী।",
    imageCredit: "Meridian Tech Desk",
    publishedAt: "2026-12-07T07:05:00+06:00",
    updatedAt: "2026-12-07T07:40:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 31200,
    status: "published",
  },
  {
    id: "art-016",
    slug: "coxs-bazar-subsea-fiber-cable-landing-triples-bandwidth",
    title:
      "SEA-ME-WE 6 Subsea Fiber Cable Goes Live in Cox's Bazar, Tripling Bangladesh's International Bandwidth",
    titleBn:
      "কক্সবাজারে সি-মি-উই ৬ সাবমেরিন ক্যাবল চালু, আন্তর্জাতিক ব্যান্ডউইথ বাড়ল তিনগুণ",
    subtitle:
      "Ultra-low-latency terrestrial links to Singapore and Marseille slash cloud round-trip times for banks, BPOs, and gaming studios.",
    subtitleBn:
      "সিঙ্গাপুর ও মার্সেইয়ের সঙ্গে সরাসরি কম-ল্যাটেন্সি সংযোগে ব্যাংক, বিপিও ও ক্লাউড সেবায় নতুন গতি।",
    excerpt:
      "The 13.2-terabit-per-second subsea artery delivers redundant high-speed connectivity and cuts wholesale international internet transit tariffs by 35 percent.",
    excerptBn:
      "১৩.২ টেরাবিট সক্ষমতার এই সাবমেরিন ক্যাবল নিরবচ্ছিন্ন ইন্টারনেট নিশ্চিত করার পাশাপাশি পাইকারি ব্যান্ডউইথ খরচ ৩৫ শতাংশ কমাবে।",
    content: [
      "COX'S BAZAR — Bangladesh's digital backbone received a massive capacity upgrade this morning as the SEA-ME-WE 6 subsea optical cable landing station in Cox's Bazar switched into full commercial service.",
      "Adding 13.2 terabits per second of dedicated capacity, the direct subsea route links Bangladesh to major hyperscale cloud regions in Singapore, Mumbai, and Marseille with 18 milliseconds lower latency.",
      "Telecom operators and Tier-4 data center developers say the added redundancy insulates the nation's banking, e-commerce, and IT-export ecosystems from regional cable cuts while lowering wholesale transit prices by 35 percent.",
    ],
    contentBn: [
      "কক্সবাজার — সি-মি-উই ৬ সাবমেরিন ক্যাবলের কক্সবাজার ল্যান্ডিং স্টেশন বাণিজ্যিকভাবে চালু হওয়ায় বাংলাদেশের আন্তর্জাতিক ব্যান্ডউইথ সক্ষমতা তিনগুণ বেড়েছে।",
      "অতিরিক্ত ১৩.২ টেরাবিট সক্ষমতার ফলে সিঙ্গাপুর ও ইউরোপের ক্লাউড সার্ভারের সঙ্গে সংযোগে ল্যাটেন্সি ১৮ মিলিসেকেন্ড কমেছে।",
    ],
    keyTakeaways: [
      "Adds 13.2 Tbps of high-redundancy subsea optical capacity.",
      "Cuts wholesale international bandwidth costs by 35%.",
      "Improves cloud latency to Singapore and Europe by 18 milliseconds.",
    ],
    keyTakeawaysBn: [
      "১৩.২ টেরাবিট নতুন সাবমেরিন ক্যাবল ব্যান্ডউইথ যুক্ত হয়েছে।",
      "পাইকারি আন্তর্জাতিক ব্যান্ডউইথ খরচ ৩৫ শতাংশ কমার সম্ভাবনা।",
      "সিঙ্গাপুর ও ইউরোপের সঙ্গে ক্লাউড ল্যাটেন্সি ১৮ মিলিসেকেন্ড কমেছে।",
    ],
    category: "tech",
    tags: ["Subsea Cable", "Telecom", "Bandwidth", "Digital Infrastructure"],
    author: AUTHORS.sadia,
    imageUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "High-capacity optical switching racks at the Cox's Bazar submarine cable landing station.",
    imageCaptionBn: "কক্সবাজার সাবমেরিন ক্যাবল ল্যান্ডিং স্টেশনের উচ্চ-ক্ষমতাসম্পন্ন অপটিক্যাল সুইচিং র‍্যাক।",
    imageCredit: "Meridian Tech Desk",
    publishedAt: "2026-12-06T11:30:00+06:00",
    updatedAt: "2026-12-06T12:15:00+06:00",
    readTimeMinutes: 3,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 20540,
    status: "published",
  },
  {
    id: "art-017",
    slug: "bangladesh-tigers-seal-historic-test-series-win-pace-attack",
    title:
      "Relentless Pace Trio Propels Bangladesh to Historic 2–0 Test Series Sweep",
    titleBn:
      "পেস ত্রয়ীর দুর্দান্ত বোলিংয়ে বাংলাদেশের ঐতিহাসিক ২-০ টেস্ট সিরিজ জয়",
    subtitle:
      "Disciplined reverse swing and a composed fourth-innings century anchor one of Bangladesh's most complete red-ball performances.",
    subtitleBn:
      "নিয়ন্ত্রিত রিভার্স সুইং এবং চতুর্থ ইনিংসের ধৈর্যশীল শতকে টেস্ট ক্রিকেটে বাংলাদেশের অন্যতম সেরা সাফল্য।",
    excerpt:
      "Claiming 31 of the 40 wickets across the two-match series, Bangladesh's fast bowlers shattered long-standing stereotypes about subcontinental reliance on spin.",
    excerptBn:
      "দুই ম্যাচের সিরিজে ৪০ উইকেটের ৩১টিই শিকার করে বাংলাদেশের পেসাররা উপমহাদেশীয় স্পিন-নির্ভরতার চিরচেনা ধারণা বদলে দিয়েছেন।",
    content: [
      "MIRPUR — In a display of sustained hostility and tactical maturity, Bangladesh's three-pronged pace attack dismantled the visiting middle order on Day Four to clinch a commanding 142-run victory and a 2–0 Test series sweep.",
      "Operating consistently above 142 km/h on a surface offering steep bounce and late reverse swing, the seamers accounted for 31 wickets across the two Tests—the highest pace haul by Bangladesh in a home series.",
      "Earlier, the batting unit's composure stood out equally: a 168-run fourth-wicket partnership absorbed two testing sessions with the new ball, setting an unreachable fourth-innings target of 335.",
      "Head coach and team analysts credited the newly established biomechanical workload lab and red-ball A-team tours for cultivating a generation of fast bowlers capable of sustaining five-day intensity.",
    ],
    contentBn: [
      "মিরপুর — চতুর্থ দিনে দুর্দান্ত গতির ঝড় ও কৌশলগত বোলিংয়ে প্রতিপক্ষের মিডল অর্ডার গুঁড়িয়ে দিয়ে ১৪২ রানের জয় ও ২-০ টেস্ট সিরিজ নিশ্চিত করেছে বাংলাদেশ।",
      "দুই টেস্টে পেসারদের ৩১ উইকেট শিকার ঘরের মাঠে বাংলাদেশের নতুন রেকর্ড।",
    ],
    keyTakeaways: [
      "Bangladesh's pace trio captured 31 of 40 wickets across the 2–0 Test sweep.",
      "A 168-run fourth-wicket stand set up a decisive 335-run chase.",
      "Result lifts Bangladesh to its highest ICC World Test Championship points percentage.",
    ],
    keyTakeawaysBn: [
      "২-০ টেস্ট জয়ে পেস ত্রয়ীর শিকার ৪০ উইকেটের ৩১টি।",
      "চতুর্থ উইকেটে ১৬৮ রানের জুটি জয়ের ভিত গড়ে দেয়।",
      "আইসিসি বিশ্ব টেস্ট চ্যাম্পিয়নশিপে বাংলাদেশের সর্বোচ্চ পয়েন্ট শতাংশ অর্জন।",
    ],
    category: "sports",
    tags: ["Cricket", "Test Series", "Bangladesh Tigers", "Mirpur"],
    author: AUTHORS.mehedi,
    imageUrl:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Bangladesh's red-ball resurgence has been powered by disciplined fast bowling and patient middle-order partnerships.",
    imageCaptionBn: "নিয়ন্ত্রিত পেস বোলিং ও ধৈর্যশীল ব্যাটিংয়ে টেস্ট ক্রিকেটে বাংলাদেশের নতুন উত্থান।",
    imageCredit: "Meridian Sports Desk",
    publishedAt: "2026-12-07T08:00:00+06:00",
    updatedAt: "2026-12-07T08:45:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 41890,
    status: "published",
  },
  {
    id: "art-018",
    slug: "womens-cricket-high-performance-academy-opens-ahead-of-world-cup",
    title:
      "Bangladesh Women's Cricket Unveils Dedicated High-Performance Academy Ahead of 2027 World Cup",
    titleBn:
      "২০২৭ বিশ্বকাপ সামনে রেখে নারী ক্রিকেটের জন্য বিশেষায়িত হাই-পারফরম্যান্স একাডেমি উদ্বোধন",
    subtitle:
      "State-of-the-art biomechanics center in Sylhet expands central contracts and district scouting pipelines for emerging female athletes.",
    subtitleBn:
      "সিলেটে আধুনিক বায়োমেকানিক্স সেন্টারের পাশাপাশি জেলা পর্যায়ে নারী ক্রিকেটার অন্বেষণ ও কেন্দ্রীয় চুক্তি সম্প্রসারণ।",
    excerpt:
      "The Bangladesh Cricket Board doubled investment in women's domestic leagues and unveiled a year-round residential facility tailored for power-hitting and spin mastery.",
    excerptBn:
      "নারী ঘরোয়া লিগে বিনিয়োগ দ্বিগুণ করার পাশাপাশি সারা বছর প্রশিক্ষণের জন্য আবাসিক হাই-পারফরম্যান্স একাডেমি চালু করেছে বিসিবি।",
    content: [
      "SYLHET — Aiming for a maiden ICC semifinal berth, the Bangladesh Cricket Board inaugurated a dedicated Women's High-Performance Cricket Academy adjacent to the Sylhet International Cricket Stadium.",
      "Equipped with Hawk-Eye ball-tracking nets, sports-science recovery suites, and turf wickets modeled on Australian and English conditions, the center will host 60 contracted and Under-19 players year-round.",
      "Skipper Nigar Sultana and coaching staff welcomed the structural investment, noting that structured power-hitting programs and expanded district tournaments are already narrowing the gap against top-four nations.",
    ],
    contentBn: [
      "সিলেট — আইসিসি বিশ্বকাপে সেমিফাইনাল লক্ষ্য সামনে রেখে সিলেট আন্তর্জাতিক স্টেডিয়ামের পাশে নারী ক্রিকেটের বিশেষায়িত হাই-পারফরম্যান্স একাডেমি চালু হয়েছে।",
      "আধুনিক হক-আই ট্র্যাকিং নেট ও স্পোর্টস-সায়েন্স সুবিধাসহ এখানে সারা বছর ৬০ জন নারী ক্রিকেটার প্রশিক্ষণ নেবেন।",
    ],
    keyTakeaways: [
      "Year-round residential academy opens in Sylhet for 60 senior and U-19 players.",
      "Includes Hawk-Eye tracking nets and overseas-style turf pitches.",
      "BCB doubles prize pool and match fees for women's domestic competitions.",
    ],
    keyTakeawaysBn: [
      "সিলেটে ৬০ জন ক্রিকেটারের জন্য সারা বছরের আবাসিক একাডেমি চালু।",
      "হক-আই নেট ও আন্তর্জাতিক মানের টার্ফ পিচ সুবিধা।",
      "নারী ঘরোয়া লিগের ম্যাচ ফি ও প্রাইজমানি দ্বিগুণ ঘোষণা।",
    ],
    category: "sports",
    tags: ["Women's Cricket", "BCB", "Sylhet", "World Cup"],
    author: AUTHORS.mehedi,
    imageUrl:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Lush turf practice facilities in Sylhet will serve as the year-round training base for Bangladesh's women's squads.",
    imageCaptionBn: "সিলেটের আধুনিক টার্ফ মাঠে বছরব্যাপী প্রশিক্ষণ নেবে বাংলাদেশের নারী ক্রিকেট দল।",
    imageCredit: "Meridian Sports Desk",
    publishedAt: "2026-12-06T17:15:00+06:00",
    updatedAt: "2026-12-06T17:45:00+06:00",
    readTimeMinutes: 3,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 16400,
    status: "published",
  },
  {
    id: "art-019",
    slug: "premier-football-league-expands-youth-residency-academies",
    title:
      "Bangladesh Premier Football Clubs Launch Six Divisional Youth Residency Academies",
    titleBn:
      "ছয় বিভাগে যুব আবাসিক একাডেমি চালু করল বাংলাদেশ প্রিমিয়ার ফুটবল লিগের ক্লাবগুলো",
    subtitle:
      "New club-licensing rules tie top-tier participation to certified U-15 and U-18 development squads and modern turf pitches.",
    subtitleBn:
      "নতুন ক্লাব লাইসেন্সিং নীতিমালায় শীর্ষ লিগে অংশগ্রহণের জন্য অনূর্ধ্ব-১৫ ও অনূর্ধ্ব-১৮ দল এবং আধুনিক মাঠ বাধ্যতামূলক।",
    excerpt:
      "Following back-to-back regional youth titles, football administrators and private club owners are investing in long-term scouting across Rajshahi, Khulna, and Rangpur.",
    excerptBn:
      "বয়সভিত্তিক আঞ্চলিক সাফল্যের ধারাবাহিকতায় রাজশাহী, খুলনা ও রংপুরসহ ছয় বিভাগে দীর্ঘমেয়াদী ফুটবল একাডেমি গড়ে তোলা হচ্ছে।",
    content: [
      "DHAKA — Top-flight clubs in the Bangladesh Premier League have formally inaugurated six regional youth residency academies under a reformed licensing charter backed by the Bangladesh Football Federation.",
      "Each academy combines accredited secondary schooling with UEFA-licensed coaching, nutritional support, and GPS match-load analytics for 120 talented teenagers scouted from district tournaments.",
      "Former national captains hailed the move as the missing link needed to translate Bangladesh's passionate grassroots football culture into sustained Asian Cup competitiveness.",
    ],
    contentBn: [
      "ঢাকা — বাংলাদেশ ফুটবল ফেডারেশনের নতুন লাইসেন্সিং কাঠামোর আওতায় প্রিমিয়ার লিগের ক্লাবগুলো ছয় বিভাগে যুব আবাসিক একাডেমি চালু করেছে।",
      "পড়াশোনার পাশাপাশি আন্তর্জাতিক মানের কোচিং ও পুষ্টি সহায়তায় প্রতিটি একাডেমিতে ১২০ জন কিশোর ফুটবলার গড়ে তোলা হবে।",
    ],
    keyTakeaways: [
      "Six divisional youth academies launch under mandatory club-licensing standards.",
      "Integrates secondary education with licensed coaching and sports analytics.",
      "Targets sustained qualification for AFC Asian Cup finals.",
    ],
    keyTakeawaysBn: [
      "ক্লাব লাইসেন্সিং নীতিমালার আওতায় ছয় বিভাগে যুব একাডেমি।",
      "পড়াশোনার পাশাপাশি আধুনিক কোচিং ও ডেটা অ্যানালিটিক্স সুবিধা।",
      "এএফসি এশিয়ান কাপে নিয়মিত অংশগ্রহণের দীর্ঘমেয়াদী পরিকল্পনা।",
    ],
    category: "sports",
    tags: ["Football", "Youth Academy", "BPL", "Sports Development"],
    author: AUTHORS.mehedi,
    imageUrl:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Grassroots football academies across Bangladesh are adopting structured youth development pathways.",
    imageCaptionBn: "সারা দেশে তৃণমূল ফুটবলে আধুনিক যুব প্রশিক্ষণ কাঠামো চালু হচ্ছে।",
    imageCredit: "Meridian Sports Desk",
    publishedAt: "2026-12-06T10:30:00+06:00",
    updatedAt: "2026-12-06T11:00:00+06:00",
    readTimeMinutes: 3,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 14200,
    status: "published",
  },
  {
    id: "art-020",
    slug: "editorial-urban-mass-transit-highest-return-reform",
    title:
      "Editorial: Why Urban Mass Transit Is Bangladesh's Single Highest-Return Economic Reform",
    titleBn:
      "সম্পাদকীয়: নগর গণপরিবহন কেন বাংলাদেশের সর্বোচ্চ রিটার্নদায়ী অর্থনৈতিক সংস্কার",
    subtitle:
      "Reclaiming millions of lost commuter hours in Dhaka does more for productivity, women's workforce participation, and public health than any subsidy.",
    subtitleBn:
      "ঢাকায় যানজটে নষ্ট হওয়া লাখ লাখ কর্মঘণ্টা পুনরুদ্ধার উৎপাদনশীলতা ও নারীর কর্মসংস্থানে যেকোনো ভর্তুকির চেয়ে বেশি কার্যকর।",
    excerpt:
      "As MRT Line-1 achieves its underground breakthrough, policymakers must protect transit integration, pedestrian walkways, and transparent financing from short-term complacency.",
    excerptBn:
      "মেট্রো লাইন-১-এর সাফল্যের পর এখন জরুরি হলো সমন্বিত ফিডার বাস, ফুটপাত এবং স্বচ্ছ অর্থায়ন নিশ্চিত করা।",
    content: [
      "Every weekday morning, Greater Dhaka surrenders an estimated 8.2 million productive working hours to gridlock. For two decades, conventional wisdom treated traffic congestion as an unavoidable side effect of rapid urbanization. The quiet success of MRT Line-6—and Monday's underground breakthrough on Line-1—proves otherwise.",
      "High-capacity rail is not a prestige monument; it is a macroeconomic multiplier. Reliable, air-conditioned, predictable transit has already raised female professional mobility across Dhaka's commercial districts, cut particulate emissions along the Mirpur-Motijheel corridor, and expanded the effective labor market for employers.",
      "Yet steel rails alone cannot solve a megacity's mobility deficit. Without disciplined bus-route rationalization, shaded pedestrian corridors within 800 meters of every station, and unified digital fare cards across rail and bus networks, last-mile friction will blunt the system's promise.",
      "Bangladesh's fiscal planners must treat integrated urban transit as core industrial policy. Every taka invested in well-governed public mobility returns manifold in productivity, cleaner air, and civic dignity.",
    ],
    contentBn: [
      "প্রতি কর্মদিবসে বৃহত্তর ঢাকায় যানজটের কারণে প্রায় ৮২ লাখ কর্মঘণ্টা নষ্ট হয়। মেট্রোরেল লাইন-৬-এর সাফল্য এবং লাইন-১-এর ভূগর্ভস্থ টানেল সংযোগ প্রমাণ করেছে যে সুপরিকল্পিত গণপরিবহন এই চিত্র বদলে দিতে পারে।",
      "তবে কেবল রেললাইন যথেষ্ট নয়; প্রতিটি স্টেশনের চারপাশে মানসম্মত ফুটপাত, সমন্বিত বাস রুট এবং একক ডিজিটাল টিকিট ব্যবস্থা নিশ্চিত করা এখন সময়ের দাবি।",
    ],
    pullQuote:
      "Every taka invested in well-governed public mobility returns manifold in productivity, cleaner air, and civic dignity.",
    pullQuoteBn:
      "সুশাসিত গণপরিবহনে বিনিয়োগকৃত প্রতিটি টাকা উৎপাদনশীলতা, নির্মল বায়ু ও নাগরিক মর্যাদায় বহুগুণ হয়ে ফিরে আসে।",
    keyTakeaways: [
      "Dhaka loses an estimated 8.2 million working hours daily to surface congestion.",
      "Safe, predictable rail transit directly expands women's workforce participation.",
      "Last-mile bus integration and walkable station zones are essential next steps.",
    ],
    keyTakeawaysBn: [
      "যানজটে ঢাকায় প্রতিদিন আনুমানিক ৮২ লাখ কর্মঘণ্টা নষ্ট হয়।",
      "নিরাপদ গণপরিবহন নারীর কর্মক্ষেত্রের অংশগ্রহণ সরাসরি বাড়াচ্ছে।",
      "ফিডার বাস ও হাঁটার উপযোগী স্টেশন এলাকা গড়ে তোলা জরুরি।",
    ],
    category: "opinion",
    tags: ["Editorial", "Urban Policy", "Dhaka Metro", "Productivity"],
    author: AUTHORS.editorial,
    imageUrl:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Metropolitan skylines thrive when public transit anchors urban density and economic opportunity.",
    imageCaptionBn: "আধুনিক গণপরিবহন মহানগরীর অর্থনৈতিক সমৃদ্ধি ও জীবনমানের মূল ভিত্তি।",
    imageCredit: "Meridian Editorial Archive",
    publishedAt: "2026-12-07T07:00:00+06:00",
    updatedAt: "2026-12-07T07:00:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 26700,
    status: "published",
  },
  {
    id: "art-021",
    slug: "opinion-designing-ai-ready-higher-education-south-asia",
    title:
      "Designing an AI-Ready Higher Education System Before Demographic Dividends Fade",
    titleBn:
      "জনমিতিক লভ্যাংশ ফুরানোর আগেই এআই-উপযোগী উচ্চশিক্ষা কাঠামো গড়ে তোলার সময় এখনই",
    subtitle:
      "Rote examination models cannot prepare two million annual graduates for an economy where routine coding and clerical work are automated.",
    subtitleBn:
      "মুখস্থনির্ভর পরীক্ষা পদ্ধতি দিয়ে প্রতি বছর ২০ লাখ স্নাতককে এআই-চালিত বৈশ্বিক অর্থনীতির জন্য প্রস্তুত করা সম্ভব নয়।",
    excerpt:
      "South Asian universities must pivot rapidly from credential factories to interdisciplinary studios built around systems thinking, ethics, and applied research.",
    excerptBn:
      "দক্ষিণ এশিয়ার বিশ্ববিদ্যালয়গুলোকে সনদনির্ভর কাঠামো থেকে বেরিয়ে আন্তঃবিষয়ক গবেষণা ও সমস্যা-সমাধানভিত্তিক শিক্ষায় রূপান্তরিত হতে হবে।",
    content: [
      "Bangladesh stands at a narrow fifteen-year window where more than 65 percent of its population is of working age. Historically, such demographic dividends propelled East Asia from low-income manufacturing to high-tech prosperity. Yet the global labor market our graduates enter in 2027 is fundamentally different from Seoul in 1985.",
      "Generative AI is compressing the value of routine entry-level tasks—from basic software debugging to financial reconciliation—while multiplying the premium on domain judgment, experimental design, and cross-disciplinary synthesis.",
      "To seize this shift, our public and private universities need three urgent reforms: replacing memory-heavy annual exams with project-based assessment, embedding applied statistics and AI literacy across non-STEM faculties, and co-funding industrial research fellowships with domestic exporters.",
      "Talent is Bangladesh's most abundant natural resource. Whether it becomes our greatest comparative advantage depends on the courage of our academic reform today.",
    ],
    contentBn: [
      "বাংলাদেশের ৬৫ শতাংশের বেশি জনসংখ্যা এখন কর্মক্ষম। এই জনমিতিক লভ্যাংশকে কাজে লাগাতে হলে উচ্চশিক্ষায় মুখস্থনির্ভরতা বাদ দিয়ে গবেষণা, ডেটা বিশ্লেষণ এবং আন্তঃবিষয়ক দক্ষতাকে অগ্রাধিকার দিতে হবে।",
      "জেনারেটিভ এআই সাধারণ পর্যায়ের কাজের চাহিদা কমিয়ে দিলেও জটিল সিদ্ধান্ত গ্রহণ ও উদ্ভাবনী দক্ষতার মূল্য বহুগুণ বাড়িয়ে দিচ্ছে।",
    ],
    pullQuote:
      "Talent is Bangladesh's most abundant natural resource; academic courage will decide whether it becomes our greatest comparative advantage.",
    pullQuoteBn:
      "মেধা বাংলাদেশের সবচেয়ে বড় প্রাকৃতিক সম্পদ; আজকের শিক্ষা সংস্কারই নির্ধারণ করবে তা আমাদের শ্রেষ্ঠ শক্তিতে রূপ নেবে কি না।",
    keyTakeaways: [
      "Over 65% of Bangladesh's population is currently of working age.",
      "Universities must shift from rote exams to project-based interdisciplinary studios.",
      "Industry-funded research fellowships bridge academia and export sectors.",
    ],
    keyTakeawaysBn: [
      "বাংলাদেশের ৬৫ শতাংশের বেশি মানুষ বর্তমানে কর্মক্ষম বয়সের।",
      "মুখস্থনির্ভর পরীক্ষার বদলে প্রজেক্ট-ভিত্তিক মূল্যায়ন জরুরি।",
      "শিল্প-বিশ্ববিদ্যালয় যৌথ গবেষণা ফেলোশিপ দক্ষতা বাড়াবে।",
    ],
    category: "opinion",
    tags: ["Education", "AI Workforce", "Op-Ed", "South Asia"],
    author: AUTHORS.farhana,
    imageUrl:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "University campuses across South Asia face a defining moment to modernize curricula for the AI era.",
    imageCaptionBn: "এআই যুগের উপযোগী পাঠ্যক্রম প্রণয়নে দক্ষিণ এশিয়ার বিশ্ববিদ্যালয়গুলোর সামনে ঐতিহাসিক সুযোগ।",
    imageCredit: "Meridian Opinion",
    publishedAt: "2026-12-06T16:00:00+06:00",
    updatedAt: "2026-12-06T16:00:00+06:00",
    readTimeMinutes: 5,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 21300,
    status: "published",
  },
  {
    id: "art-022",
    slug: "opinion-navigating-maritime-diplomacy-bay-of-bengal",
    title:
      "Navigating Maritime Diplomacy: Bangladesh as the Natural Hinge of the Bay of Bengal",
    titleBn:
      "সমুদ্র কূটনীতি: বঙ্গোপসাগরীয় বাণিজ্যের প্রাকৃতিক সংযোগস্থল হিসেবে বাংলাদেশ",
    subtitle:
      "Principled non-alignment paired with deep-sea port modernization gives Dhaka unprecedented diplomatic leverage across the Indo-Pacific.",
    subtitleBn:
      "স্বাধীন পররাষ্ট্রনীতি ও গভীর সমুদ্রবন্দর আধুনিকায়ন ইন্দো-প্যাসিফিক অঞ্চলে বাংলাদেশের কূটনৈতিক গুরুত্ব বহুগুণ বাড়িয়েছে।",
    excerpt:
      "By positioning its ports as open, rules-based commercial gateways for landlocked neighbors and global shipping lines, Bangladesh turns geography into durable strategic capital.",
    excerptBn:
      "ভূবেষ্টিত প্রতিবেশী দেশ ও বৈশ্বিক শিপিং লাইনের জন্য উন্মুক্ত বাণিজ্যিক দ্বার তৈরি করে বাংলাদেশ তার ভৌগোলিক অবস্থানকে কৌশলগত সম্পদে রূপান্তর করছে।",
    content: [
      "Situated at the apex of the Bay of Bengal, Bangladesh sits astride one of the world's fastest-growing maritime corridors—connecting the landlocked economies of Nepal, Bhutan, and Northeast India to the vital sea lanes of the Indo-Pacific.",
      "With Matarbari Deep Sea Port and the Chattogram Bay Terminal entering operational phases, Dhaka's foreign policy challenge is no longer about attracting attention, but about orchestrating balanced, sovereign-first partnerships.",
      "Economic pragmatism—welcoming infrastructure capital from Japan, Europe, multilateral banks, and regional partners under transparent bidding rules—ensures that Bangladesh remains a bridge rather than a battleground.",
    ],
    contentBn: [
      "বঙ্গোপসাগরের শীর্ষে অবস্থিত বাংলাদেশ নেপাল, ভুটান ও দক্ষিণ-পূর্ব এশিয়ার মধ্যে এক অনন্য সামুদ্রিক সেতুবন্ধন।",
      "মাতারবাড়ী ও বে-টার্মিনাল চালুর মাধ্যমে স্বচ্ছ ও ভারসাম্যপূর্ণ অংশীদারিত্ব বজায় রেখে বাংলাদেশ আঞ্চলিক বাণিজ্যের কেন্দ্রবিন্দুতে পরিণত হতে পারে।",
    ],
    pullQuote:
      "Transparent, open-access ports ensure Bangladesh remains an indispensable commercial bridge across the Indo-Pacific.",
    pullQuoteBn:
      "স্বচ্ছ ও উন্মুক্ত সমুদ্রবন্দর ইন্দো-প্যাসিফিক অঞ্চলে বাংলাদেশকে অপরিহার্য বাণিজ্যিক সেতু হিসেবে প্রতিষ্ঠিত করবে।",
    keyTakeaways: [
      "Bay of Bengal connects landlocked Himalayan economies to global sea lanes.",
      "Deep-sea port modernization strengthens Dhaka's diplomatic autonomy.",
      "Transparent multilateral infrastructure rules preserve strategic balance.",
    ],
    keyTakeawaysBn: [
      "বঙ্গোপসাগর ভূবেষ্টিত হিমালয়ান অর্থনীতিকে বিশ্ব সমুদ্রপথের সঙ্গে যুক্ত করছে।",
      "গভীর সমুদ্রবন্দর আধুনিকায়ন বাংলাদেশের কূটনৈতিক স্বাতন্ত্র্য জোরদার করছে।",
      "স্বচ্ছ বহুপক্ষীয় নীতিমালা কৌশলগত ভারসাম্য রক্ষা করে।",
    ],
    category: "opinion",
    tags: ["Diplomacy", "Indo-Pacific", "Bay of Bengal", "Foreign Policy"],
    author: AUTHORS.tariqul,
    imageUrl:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Maritime corridors across the Bay of Bengal are emerging as vital arteries of 21st-century Asian trade.",
    imageCaptionBn: "একবিংশ শতাব্দীর এশীয় বাণিজ্যে বঙ্গোপসাগরীয় সমুদ্রপথ অপরিহার্য হয়ে উঠেছে।",
    imageCredit: "Meridian Opinion",
    publishedAt: "2026-12-06T13:30:00+06:00",
    updatedAt: "2026-12-06T13:30:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 19200,
    status: "published",
  },
  {
    id: "art-023",
    slug: "bengal-architecture-biennale-opens-climate-adaptive-pavilions",
    title:
      "Bengal Architecture Biennale Opens in Dhaka with Climate-Adaptive Bamboo and Terracotta Pavilions",
    titleBn:
      "জলবায়ু-সহনশীল বাঁশ ও টেরাকোটা প্যাভিলিয়ন নিয়ে ঢাকায় বেঙ্গল স্থাপত্য দ্বিবার্ষিকী শুরু",
    subtitle:
      "Architects from 18 countries celebrate monsoon modernism, passive cooling, and riverine urbanism inspired by Muzharul Islam and Louis Kahn.",
    subtitleBn:
      "মাজহারুল ইসলাম ও লুই কানের প্রেরণায় ১৮টি দেশের স্থপতিরা বর্ষা-উপযোগী ও প্রাকৃতিক শীতলীকরণ স্থাপত্য প্রদর্শন করছেন।",
    excerpt:
      "The month-long exhibition showcases low-carbon civic design tailored for deltaic megacities confronting extreme heat and seasonal flooding.",
    excerptBn:
      "মাসব্যাপী এই প্রদর্শনীতে তীব্র তাপপ্রবাহ ও বন্যার ঝুঁকিতে থাকা বদ্বীপ নগরগুলোর জন্য কম কার্বন নিঃসরণকারী স্থাপত্য নকশা তুলে ধরা হয়েছে।",
    content: [
      "DHAKA — Drawing architects, urbanists, and students from 18 nations, the Bengal Architecture Biennale opened this weekend with a series of open-air bamboo, brick, and terracotta pavilions celebrating monsoon-resilient design.",
      "Curators highlighted how Bengal's vernacular wisdom—deep shaded verandas, breathable perforated brickwork, and elevated plinths—offers urgent lessons for global cities grappling with urban heat islands.",
      "Public lectures throughout December will examine affordable climate-adaptive housing for coastal towns and the conservation of Dhaka's mid-century modernist landmarks.",
    ],
    contentBn: [
      "ঢাকা — ১৮টি দেশের স্থপতি ও নগর পরিকল্পনাবিদদের অংশগ্রহণে ঢাকায় শুরু হয়েছে বেঙ্গল স্থাপত্য দ্বিবার্ষিকী।",
      "বাংলার ঐতিহ্যবাহী বারান্দা, ছিদ্রযুক্ত ইটের দেয়াল ও বাঁশের কাঠামো কীভাবে আধুনিক নগর তাপপ্রবাহ মোকাবিলা করতে পারে, তা প্রদর্শনীতে তুলে ধরা হয়েছে।",
    ],
    keyTakeaways: [
      "Architects from 18 nations exhibit passive-cooling and flood-resilient structures.",
      "Draws inspiration from Bengal's vernacular craft and mid-century modernism.",
      "Free public exhibitions and design workshops run across Dhaka through December.",
    ],
    keyTakeawaysBn: [
      "১৮টি দেশের স্থপতিদের প্রাকৃতিক শীতলীকরণ ও বন্যা-সহনশীল স্থাপত্য প্রদর্শনী।",
      "বাংলার ঐতিহ্যবাহী কারুশিল্প ও আধুনিক স্থাপত্যের সমন্বয়।",
      "ডিসেম্বরজুড়ে ঢাকায় উন্মুক্ত প্রদর্শনী ও কর্মশালা।",
    ],
    category: "culture",
    tags: ["Architecture", "Biennale", "Dhaka", "Climate Design"],
    author: AUTHORS.anika,
    imageUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Natural light, brick geometry, and passive ventilation define the Biennale's climate-adaptive showcase.",
    imageCaptionBn: "প্রাকৃতিক আলো, ইটের জ্যামিতি ও বায়ুচলাচল ব্যবস্থাই প্রদর্শনীর মূল আকর্ষণ।",
    imageCredit: "Meridian Culture Desk",
    publishedAt: "2026-12-06T09:40:00+06:00",
    updatedAt: "2026-12-06T10:00:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 15100,
    status: "published",
  },
  {
    id: "art-024",
    slug: "video-inside-dhaka-metro-line-1-tunneling",
    title:
      "WATCH: 30 Meters Below Dhaka — Inside the Tunnel Boring Breakthrough of MRT Line-1",
    titleBn:
      "ভিডিও: ঢাকার ৩০ মিটার গভীরে — মেট্রোরেল লাইন-১-এর টানেল খনন অভিযান",
    subtitle:
      "Meridian Broadcast goes underground with lead tunnel engineers as Dhaka enters the era of subterranean rapid transit.",
    subtitleBn:
      "মেরিডিয়ান ব্রডকাস্টের বিশেষ প্রতিবেদনে দেখুন ঢাকার প্রথম ভূগর্ভস্থ মেট্রো টানেলের ভেতরের দৃশ্য।",
    excerpt:
      "Exclusive subterranean footage captures the moment twin 900-tonne boring shields connected beneath Progoti Sarani.",
    excerptBn:
      "প্রগতি সরণির নিচে ৯০০ টনের টুইন টানেল-বোরিং মেশিনের সংযোগ মুহূর্তের একচেটিয়া ভিডিও প্রতিবেদন।",
    content: [
      "Meridian Broadcast's field crew descended 30 meters beneath Progoti Sarani to document the precision engineering behind Bangladesh's first underground metro corridor.",
      "Watch our 6-minute documentary featuring interviews with lead geotechnical engineers, real-time ground monitoring control rooms, and a 3D visualization of the future Kamalapur Multimodal Hub.",
    ],
    contentBn: [
      "প্রগতি সরণির ৩০ মিটার গভীরে নেমে বাংলাদেশের প্রথম ভূগর্ভস্থ মেট্রোরেলের প্রকৌশল বিস্ময় ক্যামেরাবন্দী করেছে মেরিডিয়ান ব্রডকাস্ট দল।",
    ],
    keyTakeaways: [
      "Exclusive underground footage from MRT Line-1's Khilkhet-Badda station box.",
      "Explains how pressurized earth-balance shields protect Dhaka's buildings.",
    ],
    keyTakeawaysBn: [
      "খিলক্ষেত-বাড্ডা ভূগর্ভস্থ স্টেশন থেকে একচেটিয়া ভিডিও প্রতিবেদন।",
      "ভবন সুরক্ষায় আধুনিক আর্থ-ব্যালেন্স শিল্ড প্রযুক্তির ব্যাখ্যা।",
    ],
    category: "video",
    tags: ["Video", "Dhaka Metro", "Broadcast", "Documentary"],
    author: AUTHORS.tanvir,
    imageUrl:
      "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Meridian Broadcast field dispatch from the MRT Line-1 subterranean cavern.",
    imageCaptionBn: "মেট্রোরেল লাইন-১-এর ভূগর্ভস্থ টানেল থেকে মেরিডিয়ান ব্রডকাস্টের সরাসরি প্রতিবেদন।",
    imageCredit: "Meridian Broadcast",
    publishedAt: "2026-12-07T09:10:00+06:00",
    updatedAt: "2026-12-07T09:15:00+06:00",
    readTimeMinutes: 7,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 33400,
    videoDuration: "06:42",
    videoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    status: "published",
  },
  {
    id: "art-025",
    slug: "video-dse-market-wrap-institutional-blue-chip-rally",
    title:
      "MERIDIAN MARKETS: Institutional Investors Return to Dhaka Blue Chips After Steady Central Bank Signal",
    titleBn:
      "মেরিডিয়ান মার্কেটস: কেন্দ্রীয় ব্যাংকের ইতিবাচক বার্তায় ডিএসইর ব্লু-চিপ শেয়ারে প্রাতিষ্ঠানিক বিনিয়োগ",
    subtitle:
      "Senior Economics Editor Nusrat Jahan Karim breaks down Q3 pharma earnings, Treasury yield compression, and forex stability.",
    subtitleBn:
      "জ্যেষ্ঠ অর্থনীতি সম্পাদক নুসরাত জাহান করিমের বিশ্লেষণে তৃতীয় প্রান্তিকের আয় ও পুঁজিবাজারের গতিপ্রকৃতি।",
    excerpt:
      "Watch our daily studio briefing on what drove DSEX's four-session winning streak and which export sectors analysts are watching next.",
    excerptBn:
      "ডিএসইএক্স সূচকের টানা চার দিনের উত্থান এবং রপ্তানিমুখী খাতের ভবিষ্যৎ নিয়ে দৈনিক স্টুডিও বিশ্লেষণ।",
    content: [
      "In today's Meridian Markets studio wrap, Senior Economics Editor Nusrat Jahan Karim examines how cooling inflation and firmer forex reserves are reshaping institutional asset allocation in Dhaka.",
    ],
    contentBn: [
      "আজকের মেরিডিয়ান মার্কেটস বিশ্লেষণে দেখুন কীভাবে মূল্যস্ফীতি হ্রাস ও রিজার্ভ স্থিতিশীলতা ঢাকার পুঁজিবাজারে নতুন গতি আনছে।",
    ],
    keyTakeaways: [
      "Breakdown of DSEX's +0.83% advance and Tk 924 crore turnover.",
      "Interview with frontier-market equity strategists.",
    ],
    keyTakeawaysBn: [
      "ডিএসইএক্স সূচকের উত্থান ও ৯২৪ কোটি টাকার লেনদেনের বিস্তারিত।",
      "পুঁজিবাজার বিশ্লেষকদের বিশেষ সাক্ষাৎকার।",
    ],
    category: "video",
    tags: ["Video", "DSE", "Markets", "Broadcast"],
    author: AUTHORS.nusrat,
    imageUrl:
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Meridian Markets daily broadcast studio covering DSE equities and South Asian macroeconomics.",
    imageCaptionBn: "মেরিডিয়ান মার্কেটসের দৈনিক পুঁজিবাজার ও অর্থনীতি বিশ্লেষণ।",
    imageCredit: "Meridian Broadcast",
    publishedAt: "2026-12-07T08:30:00+06:00",
    updatedAt: "2026-12-07T08:35:00+06:00",
    readTimeMinutes: 4,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 19700,
    videoDuration: "04:18",
    videoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    status: "published",
  },
  {
    id: "art-026",
    slug: "video-floating-solar-farms-transforming-river-islands",
    title:
      "SPECIAL REPORT: How Floating Solar Micro-Grids Are Electrifying Bangladesh's River Char Communities",
    titleBn:
      "বিশেষ প্রতিবেদন: ভাসমান সৌর মাইক্রো-গ্রিডে বদলে যাচ্ছে বাংলাদেশের চরাঞ্চলের জীবন",
    subtitle:
      "On-the-ground video dispatch from Sirajganj and Kurigram shows how modular floating solar panels power cold storage and digital classrooms.",
    subtitleBn:
      "সিরাজগঞ্জ ও কুড়িগ্রামের চরাঞ্চলে ভাসমান সোলার প্যানেলে চলছে হিমাগার ও ডিজিটাল শ্রেণিকক্ষ।",
    excerpt:
      "Without consuming scarce arable land, floating photovoltaic arrays along Jamuna river chars are bringing 24-hour clean electricity to off-grid farmers.",
    excerptBn:
      "কৃষিজমি নষ্ট না করেই যমুনার চরাঞ্চলে ভাসমান সৌরবিদ্যুৎ কেন্দ্র দিচ্ছে ২৪ ঘণ্টা পরিবেশবান্ধব বিদ্যুৎ।",
    content: [
      "Meridian Broadcast traveled to the Jamuna basin to see how modular floating solar micro-grids are powering agricultural cold-storage hubs, irrigation pumps, and telemedicine clinics.",
    ],
    contentBn: [
      "যমুনা অববাহিকার চরাঞ্চলে ভাসমান সৌরবিদ্যুৎ কীভাবে কৃষি হিমাগার ও টেলিমেডিসিন সেবা চালু রেখেছে, দেখুন বিশেষ ভিডিও প্রতিবেদনে।",
    ],
    keyTakeaways: [
      "Floating solar preserves 100% of fertile agricultural land.",
      "Cold-storage access cuts post-harvest vegetable spoilage by 45%.",
    ],
    keyTakeawaysBn: [
      "কৃষিজমি অক্ষত রেখেই নবায়নযোগ্য বিদ্যুৎ উৎপাদন।",
      "হিমাগার সুবিধায় সবজি নষ্ট হওয়ার হার ৪৫ শতাংশ কমেছে।",
    ],
    category: "video",
    tags: ["Video", "Solar Energy", "Climate", "Rural Economy"],
    author: AUTHORS.anika,
    imageUrl:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Modular solar arrays are delivering clean, resilient power to riverine communities across northern Bangladesh.",
    imageCaptionBn: "উত্তরাঞ্চলের চরাঞ্চলে পরিবেশবান্ধব সৌরবিদ্যুৎ প্রকল্প।",
    imageCredit: "Meridian Broadcast",
    publishedAt: "2026-12-06T21:00:00+06:00",
    updatedAt: "2026-12-06T21:15:00+06:00",
    readTimeMinutes: 8,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 24300,
    videoDuration: "08:15",
    videoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    status: "published",
  },
  {
    id: "art-027",
    slug: "video-post-match-analysis-tigers-pace-revolution",
    title:
      "POST-MATCH STUDIO: Breaking Down the Seam Movement Behind Bangladesh's 2–0 Test Triumph",
    titleBn:
      "ম্যাচ-পরবর্তী স্টুডিও: বাংলাদেশের ২-০ টেস্ট জয়ের পেছনে পেসারদের সিম মুভমেন্ট বিশ্লেষণ",
    subtitle:
      "Chief Sports Correspondent Mehedi Hasan Siddiqui analyzes pitch maps, release speeds, and captaincy fields from Mirpur.",
    subtitleBn:
      "প্রধান ক্রীড়া প্রতিবেদক মেহেদী হাসান সিদ্দিকীর কৌশলগত বিশ্লেষণে মিরপুরের পিচ ম্যাপ ও বোলিং পরিকল্পনা।",
    excerpt:
      "Tactical breakdown of how Bangladesh's fast bowlers engineered reverse swing and sustained relentless pressure across all four days.",
    excerptBn:
      "চার দিনজুড়ে বাংলাদেশের পেসাররা কীভাবে রিভার্স সুইং ও নিখুঁত লাইন-লেন্থে প্রতিপক্ষকে চাপে রাখলেন তার বিস্তারিত বিশ্লেষণ।",
    content: [
      "In our 5-minute post-match studio analysis, we examine ball-tracking telemetry from Mirpur to show how Bangladesh's pace trio mastered late movement and aggressive short-ball traps.",
    ],
    contentBn: [
      "মিরপুরের বল-ট্র্যাকিং ডেটা বিশ্লেষণ করে দেখুন বাংলাদেশের পেস ত্রয়ীর ঐতিহাসিক সাফল্যের নেপথ্য কৌশল।",
    ],
    keyTakeaways: [
      "Pitch-map analysis of 31 wickets taken by Bangladesh's fast bowlers.",
      "Tactical look ahead to the upcoming overseas red-ball tour.",
    ],
    keyTakeawaysBn: [
      "বাংলাদেশের পেসারদের ৩১ উইকেটের পিচ-ম্যাপ বিশ্লেষণ।",
      "আসন্ন বিদেশ সফরের কৌশলগত প্রস্তুতি।",
    ],
    category: "video",
    tags: ["Video", "Cricket", "Analysis", "Broadcast"],
    author: AUTHORS.mehedi,
    imageUrl:
      "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&w=1400&q=85",
    imageCaption:
      "Meridian Sports Studio dissects Bangladesh's historic Test series sweep.",
    imageCaptionBn: "মেরিডিয়ান স্পোর্টস স্টুডিওতে বাংলাদেশের ঐতিহাসিক টেস্ট জয়ের বিশ্লেষণ।",
    imageCredit: "Meridian Broadcast",
    publishedAt: "2026-12-07T08:50:00+06:00",
    updatedAt: "2026-12-07T09:00:00+06:00",
    readTimeMinutes: 5,
    isBreaking: false,
    isFeatured: false,
    isSpotlight: false,
    views: 28900,
    videoDuration: "05:30",
    videoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    status: "published",
  },
];
