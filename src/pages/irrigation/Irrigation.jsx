import { useEffect, useState } from "react";
import * as api from "../../mock/api";
import { useAuth } from "../../context/AuthContext";
import { Card, SectionHeading, ProgressBar, Badge, LoadingGrid, ErrorState, EmptyState, Select } from "../../components/ui";

export default function Irrigation() {
  const { user } = useAuth();
  const isFarmer = user.role === "ROLE_FARMER";

  const [farms, setFarms] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function load() {
    setLoading(true);
    setError(null);
    api.getFarms(isFarmer ? user.farmerId : undefined)
      .then((fs) => {
        setFarms(fs);
        if (fs.length) setSelectedId(fs[0].id);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }
  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (!selectedId) return;
    api.getIrrigationStatus(selectedId).then(setStatus);
  }, [selectedId]);

  if (loading) return <LoadingGrid rows={4} />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (farms.length === 0) return <EmptyState icon="💧" title="No farms to monitor" message="Register a farm first to see irrigation data." />;

  const selectedFarm = farms.find((f) => f.id === selectedId);

  return (
    <div>
      <SectionHeading eyebrow="Irrigation Monitoring" title="Field Water Status" />

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 space-y-2">
          {farms.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedId(f.id)}
              className={`w-full text-left rounded-xl border px-4 py-3 transition-colors ${
                selectedId === f.id ? "bg-field-600 border-field-600 text-white" : "bg-white border-field-100 hover:bg-field-50 text-ink"
              }`}
            >
              <div className="font-medium">{f.name}</div>
              <div className={`text-xs ${selectedId === f.id ? "text-field-100" : "text-muted"}`}>{f.currentCrop} · {f.location}</div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2 space-y-5">
          {status && selectedFarm && (
            <>
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-display text-xl text-ink">{selectedFarm.name}</div>
                    <div className="text-sm text-muted">{selectedFarm.currentCrop} · {selectedFarm.irrigationMethod} irrigation</div>
                  </div>
                  <Badge tone={status.soilMoisture >= 55 ? "field" : "clay"}>
                    {status.soilMoisture >= 55 ? "🟢 Healthy" : "🔴 Needs water"}
                  </Badge>
                </div>
                <div className="space-y-4">
                  <ProgressBar value={status.waterLevel} label="💧 Water Level" tone="soil" />
                  <ProgressBar value={status.soilMoisture} label="🌱 Soil Moisture" tone="field" />
                </div>
              </Card>

              <Card>
                <div className="grid sm:grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <div className="text-xs text-muted uppercase tracking-wide">Last irrigation</div>
                    <div className="font-medium text-ink">{status.lastIrrigation}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted uppercase tracking-wide">Next irrigation</div>
                    <div className="font-medium text-ink">{status.nextIrrigation}</div>
                  </div>
                </div>
                <div className={`rounded-xl p-4 text-sm ${status.soilMoisture >= 55 ? "bg-field-50 text-field-700" : "bg-red-50 text-clay"}`}>
                  {status.soilMoisture >= 55 ? "✅" : "⚠️"} {status.recommendation}
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
