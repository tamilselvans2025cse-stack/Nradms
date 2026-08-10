import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Card, Modal } from "../components/ui";

const FEATURES = [
  {
    icon: "✨",
    title: "Smart Crop Recommendations",
    desc: "Enter your soil, season, and water availability — get ranked crop matches with expected yield.",
    to: "/app/recommendations",
    points: [
      "Personalized crop matches for your soil and season.",
      "Ranked alternatives to reduce risk.",
      "Built-in water and yield guidance.",
    ],
  },
  {
    icon: "🪴",
    title: "Resource Management",
    desc: "Track groundwater, soil nutrients, fertilizer stock, and land utilization from one place.",
    to: "/app/resources",
    points: [
      "See resource health at a glance.",
      "Manage stock, water, and inputs with ease.",
      "Identify gaps before they impact yield.",
    ],
  },
  {
    icon: "💧",
    title: "Irrigation Monitoring",
    desc: "Live soil-moisture and water-level readings tell you exactly when a field needs water.",
    to: "/app/irrigation",
    points: [
      "Spot fields that need water immediately.",
      "Compare moisture and runoff in one view.",
      "Reduce waste via smarter scheduling.",
    ],
  },
  {
    icon: "📜",
    title: "Government Schemes",
    desc: "Browse eligibility, apply with documents, and track approval status end to end.",
    to: "/app/schemes",
    points: [
      "Find schemes matched to your farm.",
      "Apply and track progress without paperwork.",
      "Review benefits and action items quickly.",
    ],
  },
  {
    icon: "🌤️",
    title: "Weather Insights",
    desc: "5-day forecasts by village and district, built into every irrigation decision.",
    to: "/app/weather",
    points: [
      "Local forecasts tailored to your fields.",
      "Rain, temperature and irrigation alerts.",
      "Use weather data to protect crops.",
    ],
  },
  {
    icon: "📈",
    title: "Agricultural Analytics",
    desc: "Crop distribution, water trends, and district-wise farmer activity, visualized.",
    to: "/app/analytics",
    points: [
      "Interactive charts for farm performance.",
      "Spot trends in crop and water use.",
      "Measure progress across your operation.",
    ],
  },
];

const STEPS = [
  { n: "01", title: "Register", desc: "Create a farmer, officer, or administrator account in under a minute." },
  { n: "02", title: "Add farm", desc: "Register your land with location, soil type, and water source." },
  { n: "03", title: "Enter details", desc: "Log crop and resource information for each plot." },
  { n: "04", title: "Get recommendations", desc: "Receive crop and irrigation guidance suited to your conditions." },
  { n: "05", title: "Monitor resources", desc: "Track moisture, water levels, and stock in real time." },
  { n: "06", title: "Grow productivity", desc: "Apply for schemes and act on officer-reviewed guidance." },
];

const STATS = [
  { value: "10K+", label: "Farmers" },
  { value: "5K+", label: "Farms" },
  { value: "25+", label: "Schemes" },
  { value: "50K+", label: "Resources Managed" },
];

const DEMO_CARDS = [
  { title: "Crop health", value: "🟢 Good", detail: "8 fields stable", description: "Your fields are mostly healthy, with only a few spots needing nutrient checks." },
  { title: "Water alert", value: "💧 3 farms", detail: "Add irrigation soon", description: "Three farms are below optimal moisture and need irrigation within the next 24 hours." },
  { title: "Scheme due", value: "📜 2 applications", detail: "Review status", description: "Two pending scheme applications require action to secure subsidies for this season." },
];

export default function Landing() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [selectedDemo, setSelectedDemo] = useState(null);
  return (
    <div className="bg-parchment min-h-screen">
      <header className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌾</span>
          <span className="font-display text-xl text-ink tracking-wide">NRADMS</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-ink hover:text-field-700">Login</Link>
          <Link to="/register" className="text-sm font-medium bg-field-600 hover:bg-field-700 text-white rounded-lg px-4 py-2 transition-colors">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-20 grid lg:grid-cols-2 gap-10 items-center">
        <div className="animate-rise">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-field-600 bg-field-50 border border-field-100 rounded-full px-3 py-1 mb-5">
            🌱 Natural Resource & Agriculture Platform
          </div>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.08] text-ink mb-5">
            Empowering agriculture through intelligent resource management
          </h1>
          <p className="text-lg text-muted mb-8 max-w-lg">
            NRADMS connects farmers, resources, technology, and agricultural support in one intelligent platform —
            from soil to scheme approval.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/register" className="bg-field-600 hover:bg-field-700 text-white rounded-lg px-5 py-3 text-sm font-medium transition-colors">
              🌾 Get Started
            </Link>
            <Link to="/login" className="bg-white border border-field-200 hover:bg-field-50 text-ink rounded-lg px-5 py-3 text-sm font-medium transition-colors">
              🔐 Login
            </Link>
          </div>
        </div>
        <div className="relative animate-rise" style={{ animationDelay: "0.1s" }}>
          <div className="grain-bg bg-white rounded-3xl border border-field-100 shadow-xl p-6 transition-transform duration-300 hover:-translate-y-1">
            <div className="font-display text-sm text-muted mb-4">Today's field snapshot</div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Soil Moisture", value: "62%", tone: "bg-field-500" },
                { label: "Water Level", value: "78%", tone: "bg-soil-400" },
                { label: "Active Crops", value: "5", tone: "bg-field-500" },
                { label: "Open Schemes", value: "5", tone: "bg-soil-400" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-field-50 p-4 transition-colors duration-200 hover:bg-field-100">
                  <div className="font-display text-2xl text-ink">{s.value}</div>
                  <div className="text-xs text-muted mt-1">{s.label}</div>
                  <div className="w-full h-1.5 rounded-full bg-white mt-2 overflow-hidden">
                    <div className={`h-full ${s.tone}`} style={{ width: s.value.includes("%") ? s.value : "60%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 bg-sun/90 text-soil-600 rounded-2xl px-4 py-3 shadow-lg font-mono text-xs hidden sm:block">
            🌾 Rice suitability: 92%
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-field-700 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl text-white mb-10">Everything a modern farm operation needs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-field-600/50 border border-field-500/40 rounded-2xl p-6 hover:bg-field-600/70 transition-colors">
                <div className="text-3xl mb-3">{f.icon}</div>
                <div className="font-display text-lg text-white mb-1.5">{f.title}</div>
                <div className="text-sm text-field-100/90">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl text-ink mb-10">How it works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((s) => (
            <div key={s.n} className="flex gap-4">
              <div className="font-mono text-3xl text-field-200 font-semibold shrink-0">{s.n}</div>
              <div>
                <div className="font-display text-lg text-ink">{s.title}</div>
                <div className="text-sm text-muted mt-1">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live preview */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div>
              <h2 className="font-display text-3xl text-ink">Live operational insights</h2>
              <p className="text-sm text-muted">Explore sample farm metrics and alerts before logging in.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {DEMO_CARDS.map((card) => (
                <button key={card.title} className="rounded-full border border-field-200 bg-white px-4 py-2 text-sm text-field-700 hover:bg-field-50 transition-colors" type="button" onClick={() => setSelectedDemo(card)}>
                  {card.title}
                </button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {DEMO_CARDS.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => setSelectedDemo(card)}
                className="text-left rounded-3xl border border-field-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-field-400"
              >
                <div className="text-sm text-muted mb-2">{card.title}</div>
                <div className="text-3xl font-display text-ink mb-1">{card.value}</div>
                <div className="text-sm text-field-600">{card.detail}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Modal open={!!selectedFeature} onClose={() => setSelectedFeature(null)} title={selectedFeature?.title} footer={
        <div className="flex flex-wrap gap-2 justify-end">
          <Button variant="secondary" onClick={() => setSelectedFeature(null)}>Close</Button>
          {selectedFeature?.to && (
            <Link to={selectedFeature.to} className="inline-flex items-center justify-center rounded-lg border border-transparent bg-field-600 px-4 py-2 text-sm font-medium text-white hover:bg-field-700 transition-colors">
              Open module
            </Link>
          )}
        </div>
      }>
        <p className="text-sm text-muted mb-4">{selectedFeature?.desc}</p>
        <ul className="space-y-2 text-sm text-ink">
          {selectedFeature?.points?.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-1 text-field-600">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Modal>

      <Modal open={!!selectedDemo} onClose={() => setSelectedDemo(null)} title={selectedDemo?.title} footer={<Button variant="secondary" onClick={() => setSelectedDemo(null)}>Close</Button>}>
        <p className="text-sm text-muted mb-4">{selectedDemo?.detail}</p>
        <div className="rounded-2xl bg-field-50 p-4 text-sm text-ink">
          {selectedDemo?.description}
        </div>
      </Modal>

      {/* Stats */}
      <section className="bg-soil-50 border-y border-soil-100 py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label} className="transition duration-200 hover:text-field-700">
              <div className="font-display text-4xl text-soil-600">{s.value}</div>
              <div className="text-sm text-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="max-w-7xl mx-auto px-6 py-10 text-sm text-muted flex items-center justify-between">
        <span>🌾 NRADMS — Natural Resource Utilization & Agriculture Development Management System</span>
        <div className="flex gap-4">
          <Link to="/login" className="hover:text-ink">Login</Link>
          <Link to="/register" className="hover:text-ink">Register</Link>
        </div>
      </footer>
    </div>
  );
}
