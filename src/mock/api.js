// Mock API layer.
//
// This stands in for the real Spring Boot REST API (see backend/ once generated).
// Every function here mirrors an endpoint from the spec (POST /api/auth/login,
// GET /api/farmers, etc.) with a simulated network delay and localStorage
// persistence, so swapping in real axios calls later is a drop-in replacement —
// keep the same function signatures and just replace the body with an axios call.

import {
  seedUsers, seedFarmers, seedFarms, seedCrops, seedResources,
  seedSchemes, seedApplications, seedNotifications, seedWeather, monthlyActivity,
} from "./seed";

const DB_KEY = "nradms_mock_db_v1";
const LATENCY = 380;

function loadDb() {
  const raw = localStorage.getItem(DB_KEY);
  if (raw) return JSON.parse(raw);
  const fresh = {
    users: seedUsers,
    farmers: seedFarmers,
    farms: seedFarms,
    crops: seedCrops,
    resources: seedResources,
    schemes: seedSchemes,
    applications: seedApplications,
    notifications: seedNotifications,
    weather: seedWeather,
    monthlyActivity,
  };
  localStorage.setItem(DB_KEY, JSON.stringify(fresh));
  return fresh;
}

function saveDb(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function resetMockDb() {
  localStorage.removeItem(DB_KEY);
  return loadDb();
}

function delay(result, ms = LATENCY) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (result instanceof ApiError) reject(result);
      else resolve(result);
    }, ms);
  });
}

export class ApiError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function uid(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

// ---------- auth ----------

export async function login(email, password) {
  const db = loadDb();
  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== password) {
    return delay(new ApiError("Invalid email or password", 401));
  }
  const { password: _pw, ...safeUser } = user;
  const token = btoa(`${user.id}:${Date.now()}`);
  return delay({ token, user: safeUser });
}

export async function register({ name, email, password, role }) {
  const db = loadDb();
  if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return delay(new ApiError("An account with this email already exists", 409));
  }
  const id = uid("u");
  const user = { id, name, email, password, role: role || "ROLE_FARMER" };
  db.users.push(user);

  if (user.role === "ROLE_FARMER") {
    const farmerId = uid("f");
    db.farmers.push({
      id: farmerId, userId: id, name, age: null, gender: "", phone: "", email,
      village: "", district: "", state: "Tamil Nadu", landArea: 0, soilType: "",
      waterSource: "", cropsCultivated: [],
    });
    user.farmerId = farmerId;
  }
  saveDb(db);
  const { password: _pw, ...safeUser } = user;
  const token = btoa(`${id}:${Date.now()}`);
  return delay({ token, user: safeUser });
}

// ---------- farmers ----------

export async function getFarmers() {
  const db = loadDb();
  return delay([...db.farmers]);
}

export async function getFarmer(id) {
  const db = loadDb();
  const f = db.farmers.find((x) => x.id === id);
  if (!f) return delay(new ApiError("Farmer not found", 404));
  return delay(f);
}

export async function createFarmer(payload) {
  const db = loadDb();
  const farmer = { id: uid("f"), userId: null, ...payload };
  db.farmers.push(farmer);
  saveDb(db);
  return delay(farmer);
}

export async function updateFarmer(id, payload) {
  const db = loadDb();
  const idx = db.farmers.findIndex((f) => f.id === id);
  if (idx === -1) return delay(new ApiError("Farmer not found", 404));
  db.farmers[idx] = { ...db.farmers[idx], ...payload };
  saveDb(db);
  return delay(db.farmers[idx]);
}

export async function deleteFarmer(id) {
  const db = loadDb();
  db.farmers = db.farmers.filter((f) => f.id !== id);
  saveDb(db);
  return delay({ success: true });
}

// ---------- farms ----------

export async function getFarms(farmerId) {
  const db = loadDb();
  const farms = farmerId ? db.farms.filter((f) => f.farmerId === farmerId) : [...db.farms];
  return delay(farms);
}

export async function createFarm(payload) {
  const db = loadDb();
  const farm = { id: uid("farm"), moisture: 50, waterLevel: 60, ...payload };
  db.farms.push(farm);
  saveDb(db);
  return delay(farm);
}

export async function updateFarm(id, payload) {
  const db = loadDb();
  const idx = db.farms.findIndex((f) => f.id === id);
  if (idx === -1) return delay(new ApiError("Farm not found", 404));
  db.farms[idx] = { ...db.farms[idx], ...payload };
  saveDb(db);
  return delay(db.farms[idx]);
}

export async function deleteFarm(id) {
  const db = loadDb();
  db.farms = db.farms.filter((f) => f.id !== id);
  saveDb(db);
  return delay({ success: true });
}

// ---------- crops ----------

export async function getCrops() {
  const db = loadDb();
  return delay([...db.crops]);
}

export async function createCrop(payload) {
  const db = loadDb();
  const crop = { id: uid("c"), ...payload };
  db.crops.push(crop);
  saveDb(db);
  return delay(crop);
}

export async function updateCrop(id, payload) {
  const db = loadDb();
  const idx = db.crops.findIndex((c) => c.id === id);
  if (idx === -1) return delay(new ApiError("Crop not found", 404));
  db.crops[idx] = { ...db.crops[idx], ...payload };
  saveDb(db);
  return delay(db.crops[idx]);
}

export async function deleteCrop(id) {
  const db = loadDb();
  db.crops = db.crops.filter((c) => c.id !== id);
  saveDb(db);
  return delay({ success: true });
}

// ---------- recommendations ----------
// Placeholder scoring logic — the spec calls for this to be swappable for a
// real ML model behind the same POST /api/recommendations endpoint.

export async function getRecommendation(input) {
  const db = loadDb();
  const { soilType, season, waterAvailability } = input;

  const scored = db.crops.map((crop) => {
    let score = 50;
    if (crop.season?.toLowerCase() === season?.toLowerCase()) score += 25;
    if (soilType && crop.soilRequirement?.toLowerCase().includes(soilType.toLowerCase().split(" ")[0])) score += 15;
    const waterMap = { Low: 1, Medium: 2, "Medium-High": 2.5, High: 3, "Very High": 4 };
    const reqWater = waterMap[crop.waterRequirement] ?? 2;
    const availWater = { Low: 1, Medium: 2, High: 3 }[waterAvailability] ?? 2;
    score -= Math.abs(reqWater - availWater) * 6;
    score += Math.random() * 8;
    return { ...crop, suitability: Math.max(35, Math.min(97, Math.round(score))) };
  });

  scored.sort((a, b) => b.suitability - a.suitability);
  return delay({ primary: scored[0], alternatives: scored.slice(1, 4) });
}

// ---------- irrigation ----------

export async function getIrrigationStatus(farmId) {
  const db = loadDb();
  const farm = db.farms.find((f) => f.id === farmId);
  if (!farm) return delay(new ApiError("Farm not found", 404));
  const needsWater = farm.moisture < 55;
  return delay({
    farmId,
    waterLevel: farm.waterLevel,
    soilMoisture: farm.moisture,
    irrigationMethod: farm.irrigationMethod,
    lastIrrigation: "2026-08-05",
    nextIrrigation: needsWater ? "Today" : "2026-08-10",
    recommendation: needsWater
      ? `Irrigate soon — moisture is at ${farm.moisture}%, below the 55% threshold for ${farm.currentCrop}.`
      : `Moisture is healthy at ${farm.moisture}%. No irrigation needed for ${farm.currentCrop} right now.`,
  });
}

// ---------- resources ----------

export async function getResources() {
  const db = loadDb();
  return delay(db.resources);
}

// ---------- schemes ----------

export async function getSchemes() {
  const db = loadDb();
  return delay([...db.schemes]);
}

export async function getApplications(farmerId) {
  const db = loadDb();
  const apps = farmerId ? db.applications.filter((a) => a.farmerId === farmerId) : [...db.applications];
  return delay(apps.map((a) => ({ ...a, scheme: db.schemes.find((s) => s.id === a.schemeId) })));
}

export async function applyForScheme({ farmerId, schemeId, documents }) {
  const db = loadDb();
  const app = { id: uid("app"), farmerId, schemeId, status: "Pending", appliedOn: new Date().toISOString().slice(0, 10), documents: documents || [] };
  db.applications.push(app);
  saveDb(db);
  return delay(app);
}

export async function reviewApplication(id, status) {
  const db = loadDb();
  const idx = db.applications.findIndex((a) => a.id === id);
  if (idx === -1) return delay(new ApiError("Application not found", 404));
  db.applications[idx].status = status;
  saveDb(db);
  return delay(db.applications[idx]);
}

// ---------- weather ----------

function getNearestWeather(location, db) {
  if (!location || typeof location !== "object") return null;
  const { latitude, longitude } = location;
  const mapping = [
    { key: "Tiruchengode", lat: 11.386, lng: 77.891 },
    { key: "Namakkal", lat: 11.218, lng: 78.167 },
    { key: "Erode", lat: 11.341, lng: 77.717 },
  ];
  let best = mapping[0];
  let bestDistance = Number.MAX_VALUE;
  for (const item of mapping) {
    const dx = latitude - item.lat;
    const dy = longitude - item.lng;
    const dist = dx * dx + dy * dy;
    if (dist < bestDistance) {
      bestDistance = dist;
      best = item;
    }
  }
  return db.weather[best.key] ? { location: best.key, ...db.weather[best.key] } : null;
}

export async function getWeather(location) {
  const db = loadDb();
  if (typeof location === "object" && location !== null && typeof location.latitude === "number" && typeof location.longitude === "number") {
    const nearest = getNearestWeather(location, db);
    if (nearest) return delay(nearest);
  }
  const data = db.weather[location] || db.weather["Tiruchengode"];
  return delay({ location: db.weather[location] ? location : "Tiruchengode", ...data });
}

// ---------- notifications ----------

export async function getNotifications(farmerId) {
  const db = loadDb();
  const list = db.notifications.filter((n) => n.farmerId === farmerId || n.farmerId === null);
  return delay(list.sort((a, b) => (a.date < b.date ? 1 : -1)));
}

export async function markNotificationRead(id) {
  const db = loadDb();
  const idx = db.notifications.findIndex((n) => n.id === id);
  if (idx !== -1) db.notifications[idx].read = true;
  saveDb(db);
  return delay({ success: true });
}

// ---------- analytics / dashboard ----------

export async function getDashboardStats() {
  const db = loadDb();
  const totalWater = Math.round(
    db.resources.water.reduce((s, w) => s + w.level, 0) / db.resources.water.length
  );
  return delay({
    totalFarmers: db.farmers.length,
    totalFarms: db.farms.length,
    totalLand: db.resources.land.totalArea,
    activeCrops: new Set(db.farms.map((f) => f.currentCrop)).size,
    waterAvailability: totalWater,
    irrigationOk: db.farms.filter((f) => f.moisture >= 55).length,
    irrigationNeeded: db.farms.filter((f) => f.moisture < 55).length,
    pendingApplications: db.applications.filter((a) => a.status === "Pending").length,
    schemeCount: db.schemes.length,
    monthlyActivity: db.monthlyActivity,
    cropDistribution: Object.values(
      db.farms.reduce((acc, f) => {
        acc[f.currentCrop] = acc[f.currentCrop] || { name: f.currentCrop, value: 0 };
        acc[f.currentCrop].value += 1;
        return acc;
      }, {})
    ),
    districtDistribution: Object.values(
      db.farmers.reduce((acc, f) => {
        acc[f.district] = acc[f.district] || { name: f.district, value: 0 };
        acc[f.district].value += 1;
        return acc;
      }, {})
    ),
  });
}
