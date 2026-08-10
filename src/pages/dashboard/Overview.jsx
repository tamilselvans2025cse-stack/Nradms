import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from "recharts";
import * as api from "../../mock/api";
import { useAuth, ROLE_LABELS } from "../../context/AuthContext";
import { Card, SectionHeading, StatCard, LoadingGrid, ErrorState, Badge } from "../../components/ui";

const PIE_COLORS = ["#3F6B3F", "#C97F3D", "#5C8B57", "#D9A441", "#B3452C", "#8F5220"];

export default function Overview() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState("monthlyActivity");

  function load() {
    setLoading(true);
    setError(null);
    api.getDashboardStats()
      .then(setStats)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  if (loading) return <LoadingGrid rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-semibold tracking-widest uppercase text-field-500 mb-1">
          {ROLE_LABELS[user.role]} Dashboard
        </div>
        <h1 className="font-display text-3xl text-ink">🌾 Good to see you, {user.name?.split(" ")[0]}</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="🧑‍🌾" label="Total Farmers" value={stats.totalFarmers.toLocaleString()} accent="field" />
        <StatCard icon="🏞️" label="Total Farms" value={stats.totalFarms.toLocaleString()} accent="field" />
        <StatCard icon="🌾" label="Active Crops" value={stats.activeCrops} accent="soil" />
        <StatCard icon="💧" label="Water Availability" value={`${stats.waterAvailability}%`} accent="field" />
        <StatCard icon="🌱" label="Total Agri. Land" value={`${stats.totalLand} ha`} accent="soil" />
        <StatCard icon="📜" label="Government Schemes" value={stats.schemeCount} accent="sun" />
        <StatCard icon="📥" label="Pending Applications" value={stats.pendingApplications} accent="clay" />
        <StatCard icon="🚿" label="Irrigation Needed" value={stats.irrigationNeeded} sub={`${stats.irrigationOk} farms OK`} accent="clay" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between gap-4 mb-4">
            <SectionHeading eyebrow="Trends" title="Monthly agricultural activity" />
            <div className="rounded-full border border-field-200 bg-white p-1 flex gap-1">
              {[
                { key: "monthlyActivity", label: "Activity" },
                { key: "cropDistribution", label: "Crops" },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveView(item.key)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${activeView === item.key ? "bg-field-600 text-white" : "bg-transparent text-field-600 hover:bg-field-50"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            {activeView === "monthlyActivity" ? (
              <LineChart data={stats.monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF3E9" />
                <XAxis dataKey="month" stroke="#6B7566" fontSize={12} />
                <YAxis stroke="#6B7566" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
                <Legend />
                <Line type="monotone" dataKey="irrigations" stroke="#3F6B3F" strokeWidth={2.5} name="Irrigations" dot={false} />
                <Line type="monotone" dataKey="applications" stroke="#C97F3D" strokeWidth={2.5} name="Applications" dot={false} />
                <Line type="monotone" dataKey="newFarms" stroke="#D9A441" strokeWidth={2.5} name="New Farms" dot={false} />
              </LineChart>
            ) : (
              <PieChart>
                <Pie data={stats.cropDistribution} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80} paddingAngle={3}>
                  {stats.cropDistribution.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            )}
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionHeading eyebrow="Breakdown" title="Crop distribution" />
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={stats.cropDistribution} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80} paddingAngle={3}>
                {stats.cropDistribution.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card>
          <SectionHeading eyebrow="Geography" title="Farmers by district" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.districtDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF3E9" />
              <XAxis dataKey="name" stroke="#6B7566" fontSize={12} />
              <YAxis stroke="#6B7566" fontSize={12} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
              <Bar dataKey="value" fill="#5C8B57" radius={[6, 6, 0, 0]} name="Farmers" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionHeading eyebrow="Feed" title="Recent activity" />
          <ul className="space-y-3">
            {[
              { icon: "✅", text: "PM-KISAN application approved for Murugan K.", tone: "field" },
              { icon: "💧", text: "Irrigation alert triggered — Murugan East Plot (48% moisture)", tone: "clay" },
              { icon: "🌾", text: "New crop recommendation generated for Red Loamy soil", tone: "soil" },
              { icon: "📜", text: "Micro Irrigation Fund Subsidy application submitted", tone: "sun" },
              { icon: "🧑‍🌾", text: "Kavitha M. registered as a new farmer in Salem", tone: "field" },
            ].map((a, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="text-lg">{a.icon}</span>
                <span className="text-ink flex-1">{a.text}</span>
                <Badge tone={a.tone}>new</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
