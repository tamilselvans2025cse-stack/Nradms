import { useEffect, useState } from "react";
import * as api from "../../mock/api";
import { useToast } from "../../context/ToastContext";
import { Button, Input, Select, Modal, ConfirmDialog, SectionHeading, LoadingGrid, ErrorState, Badge } from "../../components/ui";
import DataTable from "../../components/DataTable";

const BLANK = { name: "", age: "", gender: "Male", phone: "", email: "", village: "", district: "", state: "Tamil Nadu", landArea: "", soilType: "", waterSource: "", cropsCultivated: "" };

export default function Farmers() {
  const { push } = useToast();
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState(null); // { mode: 'add' | 'edit' | 'view', farmer }
  const [form, setForm] = useState(BLANK);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  function load() {
    setLoading(true);
    setError(null);
    api.getFarmers().then(setFarmers).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }
  useEffect(() => { load(); }, []);

  function openAdd() { setForm(BLANK); setModal({ mode: "add" }); }
  function openEdit(f) {
    setForm({ ...f, cropsCultivated: (f.cropsCultivated || []).join(", ") });
    setModal({ mode: "edit", farmer: f });
  }
  function openView(f) { setModal({ mode: "view", farmer: f }); }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        age: form.age ? Number(form.age) : null,
        landArea: form.landArea ? Number(form.landArea) : 0,
        cropsCultivated: form.cropsCultivated.split(",").map((s) => s.trim()).filter(Boolean),
      };
      if (modal.mode === "add") {
        const created = await api.createFarmer(payload);
        setFarmers((prev) => [...prev, created]);
        push("Farmer added successfully");
      } else {
        const updated = await api.updateFarmer(modal.farmer.id, payload);
        setFarmers((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
        push("Farmer updated successfully");
      }
      setModal(null);
    } catch (err) {
      push(err.message || "Unable to save farmer", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    try {
      await api.deleteFarmer(deleteTarget.id);
      setFarmers((prev) => prev.filter((f) => f.id !== deleteTarget.id));
      push("Farmer removed");
    } catch (err) {
      push(err.message || "Unable to delete farmer", "error");
    } finally {
      setDeleteTarget(null);
    }
  }

  if (loading) return <LoadingGrid rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const districts = [...new Set(farmers.map((f) => f.district).filter(Boolean))];

  return (
    <div>
      <SectionHeading
        eyebrow="Farmer Management"
        title={`Farmers (${farmers.length})`}
        action={<Button onClick={openAdd}>+ Add Farmer</Button>}
      />

      <DataTable
        rows={farmers}
        searchKeys={["name", "village", "district", "phone", "email"]}
        filters={[{ key: "district", label: "All Districts", options: districts }]}
        emptyProps={{ icon: "🧑‍🌾", title: "No farmers found.", message: "Try a different search, or add a new farmer to get started.", action: <Button onClick={openAdd}>+ Add Farmer</Button> }}
        columns={[
          { key: "name", label: "Name", render: (f) => <button onClick={() => openView(f)} className="font-medium text-field-700 hover:underline">{f.name}</button> },
          { key: "village", label: "Village" },
          { key: "district", label: "District" },
          { key: "landArea", label: "Land (ha)" },
          { key: "soilType", label: "Soil Type", sortable: false },
          { key: "cropsCultivated", label: "Crops", sortable: false, render: (f) => (f.cropsCultivated || []).map((c) => <Badge key={c} tone="field">{c}</Badge>) },
        ]}
        rowActions={(f) => (
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={() => openEdit(f)} className="!px-3 !py-1.5">Edit</Button>
            <Button variant="danger" onClick={() => setDeleteTarget(f)} className="!px-3 !py-1.5">Delete</Button>
          </div>
        )}
      />

      <Modal
        open={modal?.mode === "add" || modal?.mode === "edit"}
        onClose={() => setModal(null)}
        title={modal?.mode === "add" ? "Add Farmer" : "Edit Farmer"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button form="farmer-form" type="submit" disabled={saving}>{saving ? "Saving…" : "Save Farmer"}</Button>
          </>
        }
      >
        <form id="farmer-form" onSubmit={handleSave} className="space-y-3">
          <Input label="Full name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Age" type="number" value={form.age} onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))} />
            <Select label="Gender" value={form.gender} onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))}>
              <option>Male</option><option>Female</option><option>Other</option>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Phone" required value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
            <Input label="Email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Village" required value={form.village} onChange={(e) => setForm((f) => ({ ...f, village: e.target.value }))} />
            <Input label="District" required value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} />
          </div>
          <Input label="State" value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Land area (ha)" type="number" step="0.1" value={form.landArea} onChange={(e) => setForm((f) => ({ ...f, landArea: e.target.value }))} />
            <Input label="Soil type" value={form.soilType} onChange={(e) => setForm((f) => ({ ...f, soilType: e.target.value }))} />
          </div>
          <Input label="Water source" value={form.waterSource} onChange={(e) => setForm((f) => ({ ...f, waterSource: e.target.value }))} />
          <Input label="Crops cultivated (comma-separated)" value={form.cropsCultivated} onChange={(e) => setForm((f) => ({ ...f, cropsCultivated: e.target.value }))} />
        </form>
      </Modal>

      <Modal open={modal?.mode === "view"} onClose={() => setModal(null)} title={modal?.farmer?.name}>
        {modal?.farmer && (
          <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
            {[
              ["Farmer ID", modal.farmer.id], ["Age", modal.farmer.age ?? "—"], ["Gender", modal.farmer.gender || "—"],
              ["Phone", modal.farmer.phone || "—"], ["Email", modal.farmer.email || "—"],
              ["Village", modal.farmer.village || "—"], ["District", modal.farmer.district || "—"], ["State", modal.farmer.state || "—"],
              ["Land area", `${modal.farmer.landArea || 0} ha`], ["Soil type", modal.farmer.soilType || "—"], ["Water source", modal.farmer.waterSource || "—"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-muted uppercase tracking-wide">{k}</dt>
                <dd className="text-ink font-medium">{v}</dd>
              </div>
            ))}
            <div className="col-span-2">
              <dt className="text-xs text-muted uppercase tracking-wide mb-1">Crops cultivated</dt>
              <dd className="flex flex-wrap gap-1.5">{(modal.farmer.cropsCultivated || []).map((c) => <Badge key={c}>{c}</Badge>)}</dd>
            </div>
          </dl>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete farmer?"
        message={`This will permanently remove ${deleteTarget?.name} and their records. This can't be undone.`}
      />
    </div>
  );
}
