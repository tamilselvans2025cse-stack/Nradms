import { useEffect, useState } from "react";
import * as api from "../../mock/api";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Button, Card, SectionHeading, Modal, Input, LoadingGrid, ErrorState, EmptyState, StatusBadge, Badge } from "../../components/ui";
import DataTable from "../../components/DataTable";

export default function Schemes() {
  const { user } = useAuth();
  const { push } = useToast();
  const isFarmer = user.role === "ROLE_FARMER";
  const canReview = user.role === "ROLE_OFFICER" || user.role === "ROLE_ADMIN";

  const [schemes, setSchemes] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applyTarget, setApplyTarget] = useState(null);
  const [docs, setDocs] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function load() {
    setLoading(true);
    setError(null);
    Promise.all([api.getSchemes(), api.getApplications(isFarmer ? user.farmerId : undefined)])
      .then(([s, a]) => { setSchemes(s); setApplications(a); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }
  useEffect(() => { load(); }, []);

  async function handleApply(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const documents = docs.split(",").map((s) => s.trim()).filter(Boolean);
      const app = await api.applyForScheme({ farmerId: user.farmerId, schemeId: applyTarget.id, documents });
      setApplications((prev) => [...prev, { ...app, scheme: applyTarget }]);
      push("Application submitted");
      setApplyTarget(null);
      setDocs("");
    } catch (err) {
      push(err.message || "Unable to submit application", "error");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReview(app, status) {
    try {
      await api.reviewApplication(app.id, status);
      setApplications((prev) => prev.map((a) => (a.id === app.id ? { ...a, status } : a)));
      push(`Application ${status.toLowerCase()}`);
    } catch (err) {
      push(err.message || "Unable to update application", "error");
    }
  }

  if (loading) return <LoadingGrid rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const appliedSchemeIds = new Set(applications.filter((a) => a.farmerId === user.farmerId).map((a) => a.schemeId));

  return (
    <div className="space-y-8">
      <div>
        <SectionHeading eyebrow="Government Schemes" title="Available Schemes" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {schemes.map((s) => (
            <Card key={s.id} className="flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <div className="font-display text-lg text-ink leading-snug">{s.name}</div>
                <StatusBadge status={s.status} />
              </div>
              <p className="text-sm text-muted mb-3 flex-1">{s.description}</p>
              <div className="text-xs text-muted space-y-1 mb-3">
                <div><span className="font-medium text-ink">Eligibility:</span> {s.eligibility}</div>
                <div><span className="font-medium text-ink">Benefits:</span> {s.benefits}</div>
                <div><span className="font-medium text-ink">Deadline:</span> {s.deadline}</div>
              </div>
              <div className="flex gap-2">
                <a href={s.link} target="_blank" rel="noreferrer" className="text-xs text-field-700 hover:underline self-center">Official link ↗</a>
                {isFarmer && (
                  <Button
                    className="ml-auto !px-3 !py-1.5"
                    disabled={appliedSchemeIds.has(s.id)}
                    onClick={() => setApplyTarget(s)}
                  >
                    {appliedSchemeIds.has(s.id) ? "Applied" : "Apply"}
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <SectionHeading eyebrow={isFarmer ? "Your Requests" : "Review Queue"} title="Applications" />
        {applications.length === 0 ? (
          <Card><EmptyState icon="📜" title="No applications yet" message="Applications will show up here once submitted." /></Card>
        ) : (
          <DataTable
            rows={applications}
            searchKeys={["farmerId"]}
            columns={[
              { key: "scheme", label: "Scheme", render: (a) => a.scheme?.name || a.schemeId },
              { key: "appliedOn", label: "Applied On" },
              { key: "documents", label: "Documents", sortable: false, render: (a) => (a.documents || []).map((d) => <Badge key={d} tone="muted">{d}</Badge>) },
              { key: "status", label: "Status", render: (a) => <StatusBadge status={a.status} /> },
            ]}
            rowActions={canReview ? (a) => a.status === "Pending" ? (
              <div className="flex gap-2 justify-end">
                <Button variant="secondary" onClick={() => handleReview(a, "Approved")} className="!px-3 !py-1.5">Approve</Button>
                <Button variant="danger" onClick={() => handleReview(a, "Rejected")} className="!px-3 !py-1.5">Reject</Button>
              </div>
            ) : null : undefined}
          />
        )}
      </div>

      <Modal
        open={!!applyTarget}
        onClose={() => setApplyTarget(null)}
        title={`Apply — ${applyTarget?.name}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setApplyTarget(null)}>Cancel</Button>
            <Button form="apply-form" type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit Application"}</Button>
          </>
        }
      >
        <form id="apply-form" onSubmit={handleApply} className="space-y-3">
          <p className="text-sm text-muted">Required documents: {applyTarget?.documents}</p>
          <Input label="Uploaded documents (comma-separated filenames)" required value={docs} onChange={(e) => setDocs(e.target.value)} placeholder="aadhaar.pdf, land_record.pdf" />
        </form>
      </Modal>
    </div>
  );
}
