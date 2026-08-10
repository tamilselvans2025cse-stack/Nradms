import { useState } from "react";
import * as api from "../../mock/api";
import { useToast } from "../../context/ToastContext";
import { Button, Input, Select, Card, SectionHeading, EmptyState, Skeleton } from "../../components/ui";

const BLANK = { soilType: "Red Loamy", landArea: "", season: "Kharif", temperature: "", rainfall: "", waterAvailability: "Medium", previousCrop: "", location: "" };

export default function Recommendations() {
  const { push } = useToast();
  const [form, setForm] = useState(BLANK);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await api.getRecommendation(form);
      setResult(res);
    } catch (err) {
      push(err.message || "Unable to generate recommendation", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <SectionHeading eyebrow="AI-Assisted Guidance" title="Intelligent Crop Recommendation" />

      <div className="grid lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2 h-fit">
          <form onSubmit={handleSubmit} className="space-y-3">
            <Select label="Soil type" value={form.soilType} onChange={(e) => setForm((f) => ({ ...f, soilType: e.target.value }))}>
              <option>Red Loamy</option><option>Black Cotton</option><option>Alluvial</option><option>Red Sandy</option><option>Loamy</option>
            </Select>
            <Input label="Land area (ha)" type="number" step="0.1" required value={form.landArea} onChange={(e) => setForm((f) => ({ ...f, landArea: e.target.value }))} />
            <Select label="Season" value={form.season} onChange={(e) => setForm((f) => ({ ...f, season: e.target.value }))}>
              <option>Kharif</option><option>Rabi</option><option>Zaid</option><option>Annual</option>
            </Select>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Temperature (°C)" type="number" value={form.temperature} onChange={(e) => setForm((f) => ({ ...f, temperature: e.target.value }))} />
              <Input label="Rainfall (mm)" type="number" value={form.rainfall} onChange={(e) => setForm((f) => ({ ...f, rainfall: e.target.value }))} />
            </div>
            <Select label="Water availability" value={form.waterAvailability} onChange={(e) => setForm((f) => ({ ...f, waterAvailability: e.target.value }))}>
              <option>Low</option><option>Medium</option><option>High</option>
            </Select>
            <Input label="Previous crop" value={form.previousCrop} onChange={(e) => setForm((f) => ({ ...f, previousCrop: e.target.value }))} />
            <Input label="Location" required value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} placeholder="Village / district" />
            <Button type="submit" disabled={loading} className="w-full">{loading ? "Analyzing…" : "✨ Get Recommendation"}</Button>
          </form>
        </Card>

        <div className="lg:col-span-3">
          {loading && (
            <div className="space-y-3">
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          )}

          {!loading && !result && (
            <Card>
              <EmptyState
                icon="🌾"
                title="No recommendation yet"
                message="Fill in your soil, season, and water details to get a ranked crop match with expected yield."
              />
            </Card>
          )}

          {!loading && result && (
            <div className="space-y-5 animate-rise">
              <Card className="bg-field-700 border-field-700 text-white">
                <div className="text-xs font-semibold tracking-widest uppercase text-field-100 mb-2">🌾 Recommended Crop</div>
                <div className="font-display text-3xl mb-3">{result.primary.name}</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="text-field-100 text-xs">Suitability</div>
                    <div className="font-mono text-xl">{result.primary.suitability}%</div>
                  </div>
                  <div>
                    <div className="text-field-100 text-xs">Water Requirement</div>
                    <div className="font-medium">{result.primary.waterRequirement}</div>
                  </div>
                  <div>
                    <div className="text-field-100 text-xs">Expected Yield</div>
                    <div className="font-medium">{result.primary.expectedYield}</div>
                  </div>
                  <div>
                    <div className="text-field-100 text-xs">Recommended Season</div>
                    <div className="font-medium">{result.primary.season}</div>
                  </div>
                </div>
              </Card>

              <div>
                <div className="text-sm font-medium text-ink mb-2">Alternative crops</div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {result.alternatives.map((c) => (
                    <Card key={c.id}>
                      <div className="font-display text-lg text-ink">{c.name}</div>
                      <div className="text-xs text-muted mb-2">{c.season} · {c.waterRequirement} water</div>
                      <div className="font-mono text-field-700 font-semibold">{c.suitability}% match</div>
                      <div className="text-xs text-muted mt-1">Yield: {c.expectedYield}</div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
