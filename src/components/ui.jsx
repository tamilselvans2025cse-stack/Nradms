import { useEffect } from "react";

export function StatCard({ icon, label, value, sub, accent = "field", onClick }) {
  const accents = {
    field: "border-field-200 text-field-700",
    soil: "border-soil-100 text-soil-600",
    clay: "border-clay/20 text-clay",
    sun: "border-amber-100 text-soil-600",
  };
  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick(event);
        }
      } : undefined}
      className={`grain-bg bg-white rounded-2xl border ${accents[accent]} p-5 shadow-sm transition duration-200 ease-out ${onClick ? "cursor-pointer hover:shadow-xl hover:-translate-y-[0.5px]" : "hover:shadow-md"} animate-rise`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="font-display text-3xl font-semibold text-ink tabular-nums">{value}</div>
      <div className="text-sm text-muted mt-1">{label}</div>
      {sub && <div className="text-xs text-field-500 mt-2 font-mono">{sub}</div>}
    </div>
  );
}

export function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-field-100 shadow-sm p-5 transition-shadow duration-200 ease-out hover:shadow-xl ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-5 flex-wrap gap-3">
      <div>
        {eyebrow && <div className="text-xs font-semibold tracking-widest uppercase text-field-500 mb-1">{eyebrow}</div>}
        <h2 className="font-display text-2xl text-ink">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function Badge({ children, tone = "field" }) {
  const tones = {
    field: "bg-field-50 text-field-700 border-field-200",
    soil: "bg-soil-50 text-soil-600 border-soil-100",
    clay: "bg-red-50 text-clay border-red-100",
    sun: "bg-amber-50 text-soil-600 border-amber-100",
    muted: "bg-gray-50 text-muted border-gray-200",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const map = {
    Approved: <Badge tone="field">🟢 Approved</Badge>,
    Pending: <Badge tone="sun">🟡 Pending</Badge>,
    Rejected: <Badge tone="clay">🔴 Rejected</Badge>,
    Open: <Badge tone="field">🟢 Open</Badge>,
  };
  return map[status] || <Badge tone="muted">{status}</Badge>;
}

export function ProgressBar({ value, label, tone = "field" }) {
  const tones = { field: "bg-field-500", soil: "bg-soil-400", clay: "bg-clay" };
  return (
    <div>
      {label && (
        <div className="flex justify-between text-xs text-muted mb-1">
          <span>{label}</span>
          <span className="font-mono font-medium text-ink">{value}%</span>
        </div>
      )}
      <div className="w-full h-2.5 rounded-full bg-field-50 overflow-hidden">
        <div
          className={`h-full rounded-full ${tones[tone]} transition-all duration-700 ease-out`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}

export function Button({ children, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "bg-field-600 hover:bg-field-700 text-white border-transparent",
    secondary: "bg-white hover:bg-field-50 text-field-700 border-field-200",
    danger: "bg-white hover:bg-red-50 text-clay border-red-200",
    ghost: "bg-transparent hover:bg-field-50 text-ink border-transparent",
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition duration-200 ease-out transform hover:-translate-y-[0.5px] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ label, ...props }) {
  return (
    <label className="block">
      {label && <span className="block text-xs font-medium text-muted mb-1">{label}</span>}
      <input
        className="w-full rounded-lg border border-field-200 bg-white px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-field-400 focus:border-transparent transition"
        {...props}
      />
    </label>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <label className="block">
      {label && <span className="block text-xs font-medium text-muted mb-1">{label}</span>}
      <select
        className="w-full rounded-lg border border-field-200 bg-white px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-field-400 focus:border-transparent transition"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto animate-rise">
        <div className="flex items-center justify-between px-6 py-4 border-b border-field-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-display text-lg text-ink">{title}</h3>
          <button onClick={onClose} className="text-muted hover:text-ink text-xl leading-none" aria-label="Close">×</button>
        </div>
        <div className="px-6 py-5">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-field-100 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function ConfirmDialog({ open, onClose, onConfirm, title = "Are you sure?", message }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Delete</Button>
        </>
      }
    >
      <p className="text-sm text-muted">{message}</p>
    </Modal>
  );
}

export function EmptyState({ icon = "🌱", title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div className="text-4xl mb-3">{icon}</div>
      <div className="font-display text-lg text-ink mb-1">{title}</div>
      <div className="text-sm text-muted max-w-sm mb-4">{message}</div>
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div className="text-4xl mb-3">⚠️</div>
      <div className="font-display text-lg text-clay mb-1">Something went wrong</div>
      <div className="text-sm text-muted max-w-sm mb-4">{message}</div>
      {onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>}
    </div>
  );
}

export function Skeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-lg bg-field-100/70 ${className}`} />;
}

export function LoadingGrid({ rows = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-16 w-full" />
      ))}
    </div>
  );
}
