import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import * as api from "../../mock/api";
import { Card, SectionHeading, ProgressBar, LoadingGrid, ErrorState, Badge } from "../../components/ui";

const LAND_COLORS = ["#3F6B3F", "#F0E4CC"];

export default function Resources() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function load() {
    setLoading(true);
    setError(null);
    api.getResources().then(setData).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }
  useEffect(() => { load(); }, []);

  if (loading) return <LoadingGrid rows={5} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const landData = [
    { name: "Cultivated", value: data.land.cultivatedArea },
    { name: "Uncultivated", value: data.land.uncultivatedArea },
  ];

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Natural Resource Management" title="Resource Utilization" />

      <div className="grid lg:grid-cols-2 gap-5">
        <Card>
          <SectionHeading eyebrow="Water" title="Water Sources" />
          <div className="space-y-4">
            {data.water.map((w) => (
              <ProgressBar key={w.source} value={w.level} label={`💧 ${w.source}`} tone="soil" />
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeading eyebrow="Land" title="Land Utilization" />
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="55%" height={180}>
              <PieChart>
                <Pie data={landData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                  {landData.map((_, i) => <Cell key={i} fill={LAND_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 text-sm">
              <div><span className="text-muted">Total area:</span> <span className="font-medium text-ink">{data.land.totalArea} ha</span></div>
              <div><span className="text-muted">Cultivated:</span> <span className="font-medium text-field-700">{data.land.cultivatedArea} ha</span></div>
              <div><span className="text-muted">Uncultivated:</span> <span className="font-medium text-soil-600">{data.land.uncultivatedArea} ha</span></div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <SectionHeading eyebrow="Soil" title="Soil Health by Farm" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-field-50 text-left text-xs uppercase tracking-wide text-muted">
                <th className="px-4 py-3">Farm</th>
                <th className="px-4 py-3">Soil Type</th>
                <th className="px-4 py-3">pH</th>
                <th className="px-4 py-3">Moisture</th>
                <th className="px-4 py-3">Nutrient Level</th>
              </tr>
            </thead>
            <tbody>
              {data.soil.map((s) => (
                <tr key={s.farmId} className="border-t border-field-50">
                  <td className="px-4 py-3 font-mono text-xs">{s.farmId}</td>
                  <td className="px-4 py-3">{s.type}</td>
                  <td className="px-4 py-3">{s.ph}</td>
                  <td className="px-4 py-3 w-40"><ProgressBar value={s.moisture} tone="field" /></td>
                  <td className="px-4 py-3">
                    <Badge tone={s.nutrient === "High" ? "field" : s.nutrient === "Medium" ? "sun" : "clay"}>{s.nutrient}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <SectionHeading eyebrow="Inventory" title="Fertilizers, Seeds & Equipment" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.other.map((o) => (
            <div key={o.name} className="rounded-xl border border-field-100 p-4">
              <div className="text-sm font-medium text-ink">{o.name}</div>
              <div className="font-display text-2xl text-field-700 mt-1">{o.stock.toLocaleString()} <span className="text-sm text-muted font-body">{o.unit}</span></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
