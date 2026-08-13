export const statsCategories = [
  { id: "all", name: "All Categories" },
  { id: "economy", name: "Economy & Demographics" },
  { id: "energy", name: "Energy & Climate" },
  { id: "space", name: "Space & Tech" },
  { id: "infrastructure", name: "Infrastructure & Transit" },
  { id: "agri", name: "Agri & Water" },
  { id: "education", name: "Education & Health" }
];

export const statsData = [
  {
    id: "gdp",
    title: "Gross Domestic Product (GDP)",
    value: 3.75,
    unit: "Trillion USD",
    prefix: "$",
    change: "+7.2% YoY",
    category: "economy",
    description: "5th Largest Economy globally, projected to reach $5 Trillion by 2027.",
    source: "Reserve Bank of India (RBI) & IMF World Economic Outlook",
    date: "2024"
  },
  {
    id: "upi",
    title: "Real-Time Digital Payments Share",
    value: 46,
    unit: "%",
    suffix: "%",
    change: "#1 Worldwide",
    category: "economy",
    description: "India accounts for nearly half of all global real-time digital payment transactions.",
    source: "ACI Worldwide & National Payments Corporation of India (NPCI)",
    date: "2024"
  },
  {
    id: "renewable",
    title: "Installed Non-Fossil Power Capacity",
    value: 191.6,
    unit: "Gigawatts (GW)",
    suffix: " GW",
    change: "44.3% of Total",
    category: "energy",
    description: "Surpassed Paris Agreement targets 9 years ahead of schedule.",
    source: "Ministry of New and Renewable Energy (MNRE)",
    date: "2024"
  },
  {
    id: "forest",
    title: "Total Forest & Tree Cover",
    value: 809537,
    unit: "sq kilometers",
    suffix: " km²",
    change: "24.62% Land",
    category: "energy",
    description: "Expanded forest cover by over 2,200 sq km in recent survey cycles.",
    source: "Forest Survey of India (ISFR 2021 Report)",
    date: "2022"
  },
  {
    id: "space-launches",
    title: "Commercial Satellites Launched",
    value: 432,
    unit: "Foreign Satellites",
    change: "34 Countries",
    category: "space",
    description: "ISRO has launched commercial satellites for 34 nations, earning global acclaim.",
    source: "NewSpace India Limited (NSIL) / ISRO",
    date: "2024"
  },
  {
    id: "internet",
    title: "Total Telecom & Internet Subscribers",
    value: 930,
    unit: "Million Users",
    suffix: "M",
    change: "2nd Largest",
    category: "space",
    description: "World's cheapest mobile data rates driving digital equity across rural India.",
    source: "Telecom Regulatory Authority of India (TRAI)",
    date: "2024"
  },
  {
    id: "highways",
    title: "National Highways Network",
    value: 146145,
    unit: "Kilometers",
    suffix: " km",
    change: "+60% since 2014",
    category: "infrastructure",
    description: "Constructing highways at a record rate of 34+ km per day.",
    source: "Ministry of Road Transport and Highways (MoRTH)",
    date: "2024"
  },
  {
    id: "rail-elec",
    title: "Broad Gauge Rail Electrification",
    value: 95,
    unit: "%",
    suffix: "%",
    change: "Near 100% Target",
    category: "infrastructure",
    description: "Indian Railways is on track to become the world's first net-zero green railway network.",
    source: "Ministry of Railways, Govt of India",
    date: "2024"
  },
  {
    id: "grain",
    title: "Record Food Grain Production",
    value: 329.7,
    unit: "Million Tonnes",
    suffix: " MMT",
    change: "All-Time High",
    category: "agri",
    description: "Ensuring food security for 1.4 Billion citizens and global exports.",
    source: "Ministry of Agriculture & Farmers Welfare",
    date: "2024"
  },
  {
    id: "tap-water",
    title: "Rural Tap Water Connections",
    value: 142.5,
    unit: "Million Homes",
    suffix: "M",
    change: "75%+ Coverage",
    category: "agri",
    description: "Increased from 32.3 Million homes in 2019 to over 142 Million in 2024.",
    source: "Jal Jeevan Mission, Ministry of Jal Shakti",
    date: "2024"
  },
  {
    id: "literacy",
    title: "National Literacy Rate",
    value: 77.7,
    unit: "%",
    suffix: "%",
    change: "+65% since 1947",
    category: "education",
    description: "Rising literacy rates with equalizing gender ratio in higher education.",
    source: "National Sample Survey Office (NSSO Report)",
    date: "2023"
  },
  {
    id: "iit-iim",
    title: "IITs & IIMs Premier Institutions",
    value: 43,
    unit: "Institutions (23 IITs + 20 IIMs)",
    change: "Global STEM Hub",
    category: "education",
    description: "Educating world-renowned leaders, CEOs, researchers, and tech pioneers.",
    source: "Ministry of Education, Government of India",
    date: "2024"
  }
];
