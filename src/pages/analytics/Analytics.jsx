import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area } from "recharts";
import * as api from "../../mock/api";
import { Card, SectionHeading, LoadingGrid, ErrorState } from "../../components/ui";

const COLORS = ["#3F6B3F", "#C97F3D", "#5C8B57", "#D9A441", "#B3452C", "#8F5220"];

export default function Analytics() {
  const [stats, setStats] = useState(null);
  const [resources, setResources] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function load() {
    setLoading(true);
    setError(null);
    Promise.all([api.getDashboardStats(), api.getResources()])
      .then(([s, r]) => { setStats(s); setResources(r); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }
  useEffect(() => { load(); }, []);

  if (loading) return <LoadingGrid rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Analytics" title="Agricultural Analytics" />

      <div className="grid lg:grid-cols-2 gap-5">
        <Card>
          <SectionHeading eyebrow="Crop Analytics" title="Seasonal crop trends" />
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={stats.monthlyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF3E9" />
              <XAxis dataKey="month" stroke="#6B7566" fontSize={12} />
              <YAxis stroke="#6B7566" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
              <Area type="monotone" dataKey="irrigations" stroke="#3F6B3F" fill="#D7E4CC" name="Irrigation events" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionHeading eyebrow="Crop Analytics" title="Crop distribution" />
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={stats.cropDistribution} dataKey="value" nameKey="name" outerRadius={85} label>
                {stats.cropDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionHeading eyebrow="Water Analytics" title="Water source levels" />
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={resources.water} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF3E9" />
              <XAxis type="number" stroke="#6B7566" fontSize={12} domain={[0, 100]} />
              <YAxis type="category" dataKey="source" stroke="#6B7566" fontSize={11} width={120} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
              <Bar dataKey="level" fill="#5C8B57" radius={[0, 6, 6, 0]} name="Level %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionHeading eyebrow="Farmer Analytics" title="District-wise farmers" />
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={stats.districtDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF3E9" />
              <XAxis dataKey="name" stroke="#6B7566" fontSize={12} />
              <YAxis stroke="#6B7566" fontSize={12} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #D7E4CC" }} />
              <Bar dataKey="value" fill="#C97F3D" radius={[6, 6, 0, 0]} name="Farmers" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <SectionHeading eyebrow="Resource Analytics" title="Land & resource utilization" />
        <div className="grid sm:grid-cols-3 gap-4 text-center">
          <div className="rounded-xl bg-field-50 p-5">
            <div className="font-display text-3xl text-field-700">{resources.land.totalArea} ha</div>
            <div className="text-sm text-muted mt-1">Total land</div>
          </div>
          <div className="rounded-xl bg-field-50 p-5">
            <div className="font-display text-3xl text-field-700">{resources.land.cultivatedArea} ha</div>
            <div className="text-sm text-muted mt-1">Cultivated</div>
          </div>
          <div className="rounded-xl bg-soil-50 p-5">
            <div className="font-display text-3xl text-soil-600">{stats.waterAvailability}%</div>
            <div className="text-sm text-muted mt-1">Avg. water availability</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
