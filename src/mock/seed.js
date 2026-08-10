// Seed / sample data — stands in for the MySQL-backed Spring Boot database
// until the real backend is wired up.

export const seedUsers = [
  { id: "u1", name: "Murugan K.", email: "farmer@nradms.dev", password: "farmer123", role: "ROLE_FARMER", farmerId: "f1" },
  { id: "u2", name: "Priya S.", email: "officer@nradms.dev", password: "officer123", role: "ROLE_OFFICER" },
  { id: "u3", name: "Admin", email: "admin@nradms.dev", password: "admin123", role: "ROLE_ADMIN" },
];

export const seedFarmers = [
  { id: "f1", userId: "u1", name: "Murugan K.", age: 42, gender: "Male", phone: "9876543210", email: "farmer@nradms.dev", village: "Kalingapatti", district: "Tiruchengode", state: "Tamil Nadu", landArea: 4.2, soilType: "Red Loamy", waterSource: "Borewell", cropsCultivated: ["Rice", "Groundnut"] },
  { id: "f2", userId: null, name: "Lakshmi R.", age: 37, gender: "Female", phone: "9876500011", email: "lakshmi.r@example.com", village: "Vairichettipalayam", district: "Namakkal", state: "Tamil Nadu", landArea: 2.8, soilType: "Black Cotton", waterSource: "Canal", cropsCultivated: ["Cotton"] },
  { id: "f3", userId: null, name: "Selvam T.", age: 55, gender: "Male", phone: "9876500022", email: "selvam.t@example.com", village: "Pallipalayam", district: "Erode", state: "Tamil Nadu", landArea: 6.5, soilType: "Alluvial", waterSource: "River", cropsCultivated: ["Sugarcane", "Maize"] },
  { id: "f4", userId: null, name: "Kavitha M.", age: 29, gender: "Female", phone: "9876500033", email: "kavitha.m@example.com", village: "Sankari", district: "Salem", state: "Tamil Nadu", landArea: 1.9, soilType: "Red Sandy", waterSource: "Rainwater", cropsCultivated: ["Millet"] },
  { id: "f5", userId: null, name: "Ravi P.", age: 48, gender: "Male", phone: "9876500044", email: "ravi.p@example.com", village: "Bhavani", district: "Erode", state: "Tamil Nadu", landArea: 5.1, soilType: "Loamy", waterSource: "Borewell", cropsCultivated: ["Turmeric", "Rice"] },
];

export const seedFarms = [
  { id: "farm1", farmerId: "f1", name: "Murugan Home Farm", location: "Kalingapatti", lat: 11.386, lng: 77.891, landArea: 2.5, soilType: "Red Loamy", waterSource: "Borewell", irrigationMethod: "Drip", currentCrop: "Rice", cropSeason: "Kharif", moisture: 62, waterLevel: 78 },
  { id: "farm2", farmerId: "f1", name: "Murugan East Plot", location: "Kalingapatti East", lat: 11.392, lng: 77.902, landArea: 1.7, soilType: "Red Loamy", waterSource: "Borewell", irrigationMethod: "Sprinkler", currentCrop: "Groundnut", cropSeason: "Rabi", moisture: 48, waterLevel: 55 },
  { id: "farm3", farmerId: "f2", name: "Lakshmi Cotton Field", location: "Vairichettipalayam", lat: 11.229, lng: 78.171, landArea: 2.8, soilType: "Black Cotton", waterSource: "Canal", irrigationMethod: "Flood", currentCrop: "Cotton", cropSeason: "Kharif", moisture: 55, waterLevel: 70 },
  { id: "farm4", farmerId: "f3", name: "Selvam River Farm", location: "Pallipalayam", lat: 11.341, lng: 77.712, landArea: 6.5, soilType: "Alluvial", waterSource: "River", irrigationMethod: "Flood", currentCrop: "Sugarcane", cropSeason: "Annual", moisture: 70, waterLevel: 88 },
  { id: "farm5", farmerId: "f5", name: "Ravi Turmeric Plot", location: "Bhavani", lat: 11.446, lng: 77.685, landArea: 3.0, soilType: "Loamy", waterSource: "Borewell", irrigationMethod: "Drip", currentCrop: "Turmeric", cropSeason: "Kharif", moisture: 58, waterLevel: 66 },
];

export const seedCrops = [
  { id: "c1", name: "Rice", type: "Cereal", season: "Kharif", soilRequirement: "Clayey/Loamy", waterRequirement: "High", tempRequirement: "20-35°C", duration: "120-150 days", expectedYield: "4.5 t/ha", fertilizer: "NPK 120:60:60" },
  { id: "c2", name: "Groundnut", type: "Oilseed", season: "Rabi", soilRequirement: "Sandy Loam", waterRequirement: "Medium", tempRequirement: "20-30°C", duration: "100-130 days", expectedYield: "1.8 t/ha", fertilizer: "NPK 20:40:40" },
  { id: "c3", name: "Cotton", type: "Fiber", season: "Kharif", soilRequirement: "Black Cotton", waterRequirement: "Medium", tempRequirement: "21-30°C", duration: "150-180 days", expectedYield: "1.6 t/ha", fertilizer: "NPK 100:50:50" },
  { id: "c4", name: "Sugarcane", type: "Cash Crop", season: "Annual", soilRequirement: "Alluvial/Loamy", waterRequirement: "Very High", tempRequirement: "20-35°C", duration: "300-365 days", expectedYield: "70 t/ha", fertilizer: "NPK 250:115:115" },
  { id: "c5", name: "Maize", type: "Cereal", season: "Kharif", soilRequirement: "Well-drained Loamy", waterRequirement: "Medium", tempRequirement: "18-27°C", duration: "90-110 days", expectedYield: "3.2 t/ha", fertilizer: "NPK 120:60:40" },
  { id: "c6", name: "Millet", type: "Cereal", season: "Kharif", soilRequirement: "Red Sandy", waterRequirement: "Low", tempRequirement: "25-35°C", duration: "70-100 days", expectedYield: "1.2 t/ha", fertilizer: "NPK 40:20:20" },
  { id: "c7", name: "Turmeric", type: "Spice", season: "Kharif", soilRequirement: "Loamy", waterRequirement: "Medium-High", tempRequirement: "20-30°C", duration: "210-270 days", expectedYield: "6.5 t/ha", fertilizer: "NPK 60:50:120" },
];

export const seedResources = {
  water: [
    { source: "Groundwater", level: 68 },
    { source: "Surface Water", level: 54 },
    { source: "Reservoir", level: 81 },
    { source: "Borewell", level: 60 },
    { source: "Rainwater Harvesting", level: 45 },
  ],
  soil: [
    { farmId: "farm1", type: "Red Loamy", ph: 6.4, moisture: 62, nutrient: "Medium" },
    { farmId: "farm2", type: "Red Loamy", ph: 6.1, moisture: 48, nutrient: "Low" },
    { farmId: "farm3", type: "Black Cotton", ph: 7.2, moisture: 55, nutrient: "High" },
    { farmId: "farm4", type: "Alluvial", ph: 6.8, moisture: 70, nutrient: "High" },
    { farmId: "farm5", type: "Loamy", ph: 6.5, moisture: 58, nutrient: "Medium" },
  ],
  land: { totalArea: 18.1, cultivatedArea: 15.4, uncultivatedArea: 2.7 },
  other: [
    { name: "Urea Fertilizer", unit: "kg", stock: 1240 },
    { name: "DAP Fertilizer", unit: "kg", stock: 860 },
    { name: "Certified Paddy Seeds", unit: "kg", stock: 420 },
    { name: "Drip Irrigation Kits", unit: "units", stock: 36 },
    { name: "Power Tillers", unit: "units", stock: 9 },
  ],
};

export const seedSchemes = [
  { id: "s1", name: "PM-KISAN Samman Nidhi", description: "Direct income support of ₹6,000/year to eligible farmer families, paid in three installments.", eligibility: "Small & marginal landholding farmer families", benefits: "₹6,000 per year (₹2,000 x 3 installments)", documents: "Aadhaar, land records, bank passbook", deadline: "2026-09-30", link: "https://pmkisan.gov.in", status: "Open" },
  { id: "s2", name: "Pradhan Mantri Fasal Bima Yojana", description: "Crop insurance scheme covering yield losses from natural calamities, pests and diseases.", eligibility: "All farmers growing notified crops in notified areas", benefits: "Insurance cover against crop loss", documents: "Land records, sowing certificate, bank passbook", deadline: "2026-08-31", link: "https://pmfby.gov.in", status: "Open" },
  { id: "s3", name: "Micro Irrigation Fund Subsidy", description: "Subsidy for drip and sprinkler irrigation systems to improve water use efficiency.", eligibility: "Farmers installing new micro-irrigation systems", benefits: "Up to 55% subsidy on system cost", documents: "Land records, quotation from vendor, Aadhaar", deadline: "2026-10-15", link: "https://pmksy.gov.in", status: "Open" },
  { id: "s4", name: "Soil Health Card Scheme", description: "Free soil testing and nutrient recommendations issued every 2 years per holding.", eligibility: "All landholding farmers", benefits: "Free soil test report with fertilizer recommendations", documents: "Land records, Aadhaar", deadline: "2026-12-31", link: "https://soilhealth.dac.gov.in", status: "Open" },
  { id: "s5", name: "Kisan Credit Card", description: "Short-term credit for cultivation expenses at subsidized interest rates.", eligibility: "All farmers including tenant farmers and sharecroppers", benefits: "Credit up to ₹3 lakh at 4% effective interest", documents: "Aadhaar, land records / lease agreement, passport photo", deadline: "Rolling", link: "https://kcc.gov.in", status: "Open" },
];

export const seedApplications = [
  { id: "app1", farmerId: "f1", schemeId: "s1", status: "Approved", appliedOn: "2026-06-02", documents: ["aadhaar.pdf", "land_record.pdf"] },
  { id: "app2", farmerId: "f1", schemeId: "s3", status: "Pending", appliedOn: "2026-07-20", documents: ["quotation.pdf"] },
  { id: "app3", farmerId: "f2", schemeId: "s2", status: "Pending", appliedOn: "2026-07-28", documents: ["sowing_cert.pdf"] },
  { id: "app4", farmerId: "f3", schemeId: "s5", status: "Rejected", appliedOn: "2026-05-14", documents: ["lease.pdf"] },
];

export const seedNotifications = [
  { id: "n1", farmerId: "f1", type: "irrigation", message: "Farm 'Murugan East Plot' needs irrigation within 24 hours — soil moisture at 48%.", read: false, date: "2026-08-07" },
  { id: "n2", farmerId: "f1", type: "weather", message: "Moderate rainfall expected in Tiruchengode over the next 2 days.", read: false, date: "2026-08-07" },
  { id: "n3", farmerId: "f1", type: "scheme", message: "Your PM-KISAN application has been approved.", read: true, date: "2026-06-05" },
  { id: "n4", farmerId: "f1", type: "recommendation", message: "New crop recommendation available for your soil profile.", read: false, date: "2026-08-06" },
  { id: "n5", farmerId: null, type: "alert", message: "District-wide advisory: reduce borewell usage during peak hours this week.", read: false, date: "2026-08-05" },
];

export const seedWeather = {
  "Tiruchengode": {
    temp: 31,
    feelsLike: 33,
    humidity: 68,
    rainfall: 4.2,
    wind: 11,
    uvIndex: 7,
    pressure: 1008,
    visibility: 10,
    cloudCover: 42,
    dewPoint: 23,
    chanceOfRain: 35,
    sunrise: "06:10",
    sunset: "18:20",
    condition: "Partly Cloudy",
    description: "Warm with scattered clouds and a chance of evening showers.",
    forecast: [
      { day: "Sat", high: 32, low: 24, condition: "Sunny", rainChance: 10 },
      { day: "Sun", high: 30, low: 23, condition: "Rain", rainChance: 75 },
      { day: "Mon", high: 29, low: 23, condition: "Rain", rainChance: 80 },
      { day: "Tue", high: 31, low: 24, condition: "Cloudy", rainChance: 45 },
      { day: "Wed", high: 33, low: 25, condition: "Sunny", rainChance: 15 },
    ],
  },
  "Namakkal": {
    temp: 32,
    feelsLike: 34,
    humidity: 60,
    rainfall: 1.1,
    wind: 9,
    uvIndex: 8,
    pressure: 1010,
    visibility: 11,
    cloudCover: 18,
    dewPoint: 22,
    chanceOfRain: 20,
    sunrise: "06:05",
    sunset: "18:18",
    condition: "Sunny",
    description: "Bright and sunny with clear skies and light wind.",
    forecast: [
      { day: "Sat", high: 33, low: 25, condition: "Sunny", rainChance: 5 },
      { day: "Sun", high: 33, low: 25, condition: "Sunny", rainChance: 5 },
      { day: "Mon", high: 31, low: 24, condition: "Cloudy", rainChance: 25 },
      { day: "Tue", high: 30, low: 24, condition: "Rain", rainChance: 55 },
      { day: "Wed", high: 32, low: 25, condition: "Sunny", rainChance: 10 },
    ],
  },
  "Erode": {
    temp: 33,
    feelsLike: 35,
    humidity: 55,
    rainfall: 0.4,
    wind: 13,
    uvIndex: 9,
    pressure: 1009,
    visibility: 12,
    cloudCover: 15,
    dewPoint: 22,
    chanceOfRain: 10,
    sunrise: "06:00",
    sunset: "18:22",
    condition: "Sunny",
    description: "Hot and sunny with excellent visibility and light breezes.",
    forecast: [
      { day: "Sat", high: 34, low: 25, condition: "Sunny", rainChance: 5 },
      { day: "Sun", high: 34, low: 26, condition: "Sunny", rainChance: 5 },
      { day: "Mon", high: 32, low: 25, condition: "Cloudy", rainChance: 20 },
      { day: "Tue", high: 31, low: 24, condition: "Cloudy", rainChance: 30 },
      { day: "Wed", high: 33, low: 25, condition: "Sunny", rainChance: 10 },
    ],
  },
};

export const monthlyActivity = [
  { month: "Mar", irrigations: 42, applications: 6, newFarms: 2 },
  { month: "Apr", irrigations: 58, applications: 9, newFarms: 3 },
  { month: "May", irrigations: 71, applications: 5, newFarms: 1 },
  { month: "Jun", irrigations: 65, applications: 12, newFarms: 4 },
  { month: "Jul", irrigations: 80, applications: 8, newFarms: 2 },
  { month: "Aug", irrigations: 49, applications: 4, newFarms: 1 },
];
