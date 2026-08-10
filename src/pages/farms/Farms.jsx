import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import * as api from "../../mock/api";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Button, Input, Select, Modal, ConfirmDialog, SectionHeading, LoadingGrid, ErrorState, Card, Badge, ProgressBar } from "../../components/ui";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const BLANK = { name: "", location: "", lat: "", lng: "", landArea: "", soilType: "", waterSource: "", irrigationMethod: "Drip", currentCrop: "", cropSeason: "Kharif" };

export default function Farms() {
  const { user } = useAuth();
  const { push } = useToast();
  const isFarmer = user.role === "ROLE_FARMER";

  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  function load() {
    setLoading(true);
    setError(null);
    api.getFarms(isFarmer ? user.farmerId : undefined)
      .then(setFarms)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }
  useEffect(() => { load(); }, []);

  const center = useMemo(() => {
    if (farms.length === 0) return [11.35, 77.85];
    return [farms.reduce((s, f) => s + f.lat, 0) / farms.length, farms.reduce((s, f) => s + f.lng, 0) / farms.length];
  }, [farms]);

  function openAdd() { setForm(BLANK); setModal({ mode: "add" }); }
  function openEdit(f) { setForm(f); setModal({ mode: "edit", farm: f }); }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, lat: Number(form.lat), lng: Number(form.lng), landArea: Number(form.landArea), farmerId: isFarmer ? user.farmerId : (form.farmerId || "f1") };
      if (modal.mode === "add") {
        const created = await api.createFarm(payload);
        setFarms((prev) => [...prev, created]);
        push("Farm registered successfully");
      } else {
        const updated = await api.updateFarm(modal.farm.id, payload);
        setFarms((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
        push("Farm updated successfully");
      }
      setModal(null);
    } catch (err) {
      push(err.message || "Unable to save farm", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    try {
      await api.deleteFarm(deleteTarget.id);
      setFarms((prev) => prev.filter((f) => f.id !== deleteTarget.id));
      push("Farm removed");
    } catch (err) {
      push(err.message || "Unable to delete farm", "error");
    } finally {
      setDeleteTarget(null);
    }
  }

  if (loading) return <LoadingGrid rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div>
      <SectionHeading eyebrow="Farm Management" title={`Farms (${farms.length})`} action={<Button onClick={openAdd}>+ Register Farm</Button>} />

      {farms.length > 0 && (
        <Card className="mb-6 !p-2">
          <MapContainer center={center} zoom={10} style={{ height: 360, width: "100%", borderRadius: 14 }}>
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {farms.map((f) => (
              <Marker key={f.id} position={[f.lat, f.lng]} icon={markerIcon}>
                <Popup>
                  <div className="text-sm">
                    <div className="font-semibold mb-1">{f.name}</div>
                    <div>Crop: {f.currentCrop}</div>
                    <div>Land area: {f.landArea} ha</div>
                    <div>Water source: {f.waterSource}</div>
                    <div>Irrigation: {f.moisture >= 55 ? "OK" : "Needs water"}</div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </Card>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {farms.map((f) => (
          <Card key={f.id} className="animate-rise">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="font-display text-lg text-ink">{f.name}</div>
                <div className="text-xs text-muted">{f.location}</div>
              </div>
              <Badge tone={f.moisture >= 55 ? "field" : "clay"}>{f.moisture >= 55 ? "Healthy" : "Needs water"}</Badge>
            </div>
            <div className="text-sm text-muted mb-3">
              🌾 {f.currentCrop} · {f.cropSeason} · {f.landArea} ha
            </div>
            <div className="space-y-2 mb-4">
              <ProgressBar value={f.moisture} label="Soil Moisture" tone="field" />
              <ProgressBar value={f.waterLevel} label="Water Level" tone="soil" />
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => openEdit(f)} className="!px-3 !py-1.5 flex-1">Edit</Button>
              <Button variant="danger" onClick={() => setDeleteTarget(f)} className="!px-3 !py-1.5">Delete</Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={modal?.mode === "add" || modal?.mode === "edit"}
        onClose={() => setModal(null)}
        title={modal?.mode === "add" ? "Register Farm" : "Edit Farm"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button form="farm-form" type="submit" disabled={saving}>{saving ? "Saving…" : "Save Farm"}</Button>
          </>
        }
      >
        <form id="farm-form" onSubmit={handleSave} className="space-y-3">
          <Input label="Farm name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <Input label="Location" required value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Latitude" type="number" step="0.0001" required value={form.lat} onChange={(e) => setForm((f) => ({ ...f, lat: e.target.value }))} />
            <Input label="Longitude" type="number" step="0.0001" required value={form.lng} onChange={(e) => setForm((f) => ({ ...f, lng: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Land area (ha)" type="number" step="0.1" required value={form.landArea} onChange={(e) => setForm((f) => ({ ...f, landArea: e.target.value }))} />
            <Input label="Soil type" value={form.soilType} onChange={(e) => setForm((f) => ({ ...f, soilType: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Water source" value={form.waterSource} onChange={(e) => setForm((f) => ({ ...f, waterSource: e.target.value }))} />
            <Select label="Irrigation method" value={form.irrigationMethod} onChange={(e) => setForm((f) => ({ ...f, irrigationMethod: e.target.value }))}>
              <option>Drip</option><option>Sprinkler</option><option>Flood</option><option>Manual</option>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Current crop" value={form.currentCrop} onChange={(e) => setForm((f) => ({ ...f, currentCrop: e.target.value }))} />
            <Select label="Crop season" value={form.cropSeason} onChange={(e) => setForm((f) => ({ ...f, cropSeason: e.target.value }))}>
              <option>Kharif</option><option>Rabi</option><option>Zaid</option><option>Annual</option>
            </Select>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Remove farm?"
        message={`This will permanently remove ${deleteTarget?.name}.`}
      />
    </div>
  );
}
