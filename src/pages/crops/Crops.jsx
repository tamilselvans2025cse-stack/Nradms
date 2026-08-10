import { useEffect, useState } from "react";
import * as api from "../../mock/api";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Button, Input, Select, Modal, ConfirmDialog, SectionHeading, LoadingGrid, ErrorState, Badge } from "../../components/ui";
import DataTable from "../../components/DataTable";

const BLANK = { name: "", type: "Cereal", season: "Kharif", soilRequirement: "", waterRequirement: "Medium", tempRequirement: "", duration: "", expectedYield: "", fertilizer: "" };

export default function Crops() {
  const { user } = useAuth();
  const { push } = useToast();
  const canManage = user.role === "ROLE_ADMIN" || user.role === "ROLE_OFFICER";

  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  function load() {
    setLoading(true);
    setError(null);
    api.getCrops().then(setCrops).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }
  useEffect(() => { load(); }, []);

  function openAdd() { setForm(BLANK); setModal({ mode: "add" }); }
  function openEdit(c) { setForm(c); setModal({ mode: "edit", crop: c }); }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (modal.mode === "add") {
        const created = await api.createCrop(form);
        setCrops((prev) => [...prev, created]);
        push("Crop added successfully");
      } else {
        const updated = await api.updateCrop(modal.crop.id, form);
        setCrops((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
        push("Crop updated successfully");
      }
      setModal(null);
    } catch (err) {
      push(err.message || "Unable to save crop", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    try {
      await api.deleteCrop(deleteTarget.id);
      setCrops((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      push("Crop removed");
    } catch (err) {
      push(err.message || "Unable to delete crop", "error");
    } finally {
      setDeleteTarget(null);
    }
  }

  if (loading) return <LoadingGrid rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const seasons = [...new Set(crops.map((c) => c.season))];

  return (
    <div>
      <SectionHeading
        eyebrow="Crop Management"
        title={`Crop Catalog (${crops.length})`}
        action={canManage && <Button onClick={openAdd}>+ Add Crop</Button>}
      />

      <DataTable
        rows={crops}
        searchKeys={["name", "type"]}
        filters={[{ key: "season", label: "All Seasons", options: seasons }]}
        emptyProps={{ icon: "🌾", title: "No crops found.", message: "Try a different search." }}
        columns={[
          { key: "name", label: "Crop" },
          { key: "type", label: "Type" },
          { key: "season", label: "Season", render: (c) => <Badge tone="field">{c.season}</Badge> },
          { key: "waterRequirement", label: "Water Need" },
          { key: "duration", label: "Duration" },
          { key: "expectedYield", label: "Exp. Yield" },
        ]}
        rowActions={canManage ? (c) => (
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={() => openEdit(c)} className="!px-3 !py-1.5">Edit</Button>
            <Button variant="danger" onClick={() => setDeleteTarget(c)} className="!px-3 !py-1.5">Delete</Button>
          </div>
        ) : undefined}
      />

      <Modal
        open={modal?.mode === "add" || modal?.mode === "edit"}
        onClose={() => setModal(null)}
        title={modal?.mode === "add" ? "Add Crop" : "Edit Crop"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button form="crop-form" type="submit" disabled={saving}>{saving ? "Saving…" : "Save Crop"}</Button>
          </>
        }
      >
        <form id="crop-form" onSubmit={handleSave} className="space-y-3">
          <Input label="Crop name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Type" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} />
            <Select label="Season" value={form.season} onChange={(e) => setForm((f) => ({ ...f, season: e.target.value }))}>
              <option>Kharif</option><option>Rabi</option><option>Zaid</option><option>Annual</option>
            </Select>
          </div>
          <Input label="Soil requirement" value={form.soilRequirement} onChange={(e) => setForm((f) => ({ ...f, soilRequirement: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Water requirement" value={form.waterRequirement} onChange={(e) => setForm((f) => ({ ...f, waterRequirement: e.target.value }))}>
              <option>Low</option><option>Medium</option><option>Medium-High</option><option>High</option><option>Very High</option>
            </Select>
            <Input label="Temperature range" value={form.tempRequirement} onChange={(e) => setForm((f) => ({ ...f, tempRequirement: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Duration" value={form.duration} onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))} />
            <Input label="Expected yield" value={form.expectedYield} onChange={(e) => setForm((f) => ({ ...f, expectedYield: e.target.value }))} />
          </div>
          <Input label="Fertilizer requirement" value={form.fertilizer} onChange={(e) => setForm((f) => ({ ...f, fertilizer: e.target.value }))} />
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete crop?"
        message={`This will permanently remove ${deleteTarget?.name} from the catalog.`}
      />
    </div>
  );
}
