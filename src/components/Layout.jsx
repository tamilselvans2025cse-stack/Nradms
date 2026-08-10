import { useEffect, useState } from "react";
import { NavLink, Outlet, Navigate, useNavigate } from "react-router-dom";
import { useAuth, ROLE_LABELS } from "../context/AuthContext";
import * as api from "../mock/api";

const NAV = [
  { to: "/app", label: "Overview", icon: "📊", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"], end: true },
  { to: "/app/farmers", label: "Farmers", icon: "🧑\u200d🌾", roles: ["ROLE_OFFICER", "ROLE_ADMIN"] },
  { to: "/app/farms", label: "Farms", icon: "🗺️", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"] },
  { to: "/app/crops", label: "Crops", icon: "🌾", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"] },
  { to: "/app/recommendations", label: "Recommendations", icon: "✨", roles: ["ROLE_FARMER", "ROLE_OFFICER"] },
  { to: "/app/irrigation", label: "Irrigation", icon: "💧", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"] },
  { to: "/app/resources", label: "Resources", icon: "🪴", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"] },
  { to: "/app/schemes", label: "Schemes", icon: "📜", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"] },
  { to: "/app/weather", label: "Weather", icon: "🌤️", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"] },
  { to: "/app/analytics", label: "Analytics", icon: "📈", roles: ["ROLE_FARMER", "ROLE_OFFICER", "ROLE_ADMIN"] },
];

export function ProtectedRoute() {
  const { user, ready } = useAuth();
  if (!ready) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function NotificationBell() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const farmerId = user.role === "ROLE_FARMER" ? user.farmerId : "f1";
    api.getNotifications(farmerId).then(setItems);
  }, [user]);

  const unread = items.filter((n) => !n.read).length;

  async function markRead(id) {
    await api.markNotificationRead(id);
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  const iconFor = { irrigation: "💧", weather: "🌤️", scheme: "📜", recommendation: "✨", alert: "🔔" };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative w-10 h-10 rounded-full border border-field-200 bg-white flex items-center justify-center hover:bg-field-50 transition-colors"
        aria-label="Notifications"
      >
        🔔
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-clay text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white rounded-2xl border border-field-100 shadow-xl z-40 animate-rise overflow-hidden">
          <div className="px-4 py-3 border-b border-field-100 font-display text-sm text-ink">
            {unread} new notification{unread !== 1 ? "s" : ""}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {items.length === 0 && <div className="p-4 text-sm text-muted">No notifications.</div>}
            {items.map((n) => (
              <button
                key={n.id}
                onClick={() => markRead(n.id)}
                className={`w-full text-left px-4 py-3 border-b border-field-50 last:border-0 hover:bg-field-50/60 flex gap-2 ${!n.read ? "bg-field-50/40" : ""}`}
              >
                <span>{iconFor[n.type] || "🔔"}</span>
                <span className="text-sm text-ink">
                  {n.message}
                  <span className="block text-xs text-muted mt-0.5">{n.date}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const items = NAV.filter((n) => n.roles.includes(user.role));

  function handleSignOut() {
    signOut();
    navigate("/");
  }

  return (
    <div className="min-h-screen flex bg-parchment">
      {/* Sidebar */}
      <aside className={`fixed lg:static z-40 inset-y-0 left-0 w-64 bg-field-700 text-field-50 flex flex-col transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="px-5 py-5 flex items-center gap-2 border-b border-field-600/60">
          <span className="text-2xl">🌾</span>
          <span className="font-display text-lg tracking-wide">NRADMS</span>
        </div>
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-field-50 text-field-800" : "text-field-100 hover:bg-field-600/60"
                }`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-field-600/60">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-field-100 hover:bg-field-600/60"
          >
            <span>🚪</span> Sign out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-ink/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-parchment/90 backdrop-blur border-b border-field-100 px-5 py-3 flex items-center justify-between">
          <button className="lg:hidden text-2xl" onClick={() => setSidebarOpen(true)} aria-label="Open menu">☰</button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="flex items-center gap-2 pl-2">
              <div className="w-9 h-9 rounded-full bg-field-100 text-field-700 flex items-center justify-center font-display font-semibold">
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-sm font-medium text-ink">{user.name}</div>
                <div className="text-xs text-muted">{ROLE_LABELS[user.role]}</div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-5 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
