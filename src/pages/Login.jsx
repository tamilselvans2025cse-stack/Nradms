import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Button, Input } from "../components/ui";

const DEMO_ACCOUNTS = [
  { role: "Farmer", email: "farmer@nradms.dev", password: "farmer123" },
  { role: "Officer", email: "officer@nradms.dev", password: "officer123" },
  { role: "Admin", email: "admin@nradms.dev", password: "admin123" },
];

export default function Login() {
  const { signIn } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signIn(form.email, form.password);
      push("Welcome back!");
      navigate("/app");
    } catch (err) {
      setError(err.message || "Unable to sign in");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-parchment grain-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 justify-center mb-6">
          <span className="text-2xl">🌾</span>
          <span className="font-display text-xl text-ink">NRADMS</span>
        </Link>
        <div className="bg-white rounded-2xl border border-field-100 shadow-lg p-7 animate-rise">
          <h1 className="font-display text-2xl text-ink mb-1">Welcome back</h1>
          <p className="text-sm text-muted mb-6">Sign in to your NRADMS account.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              placeholder="••••••••"
            />
            {error && (
              <div className="text-sm text-clay bg-red-50 border border-red-100 rounded-lg px-3 py-2">❌ {error}</div>
            )}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Signing in…" : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-field-100">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted mb-2">Demo accounts</div>
            <div className="space-y-1.5">
              {DEMO_ACCOUNTS.map((d) => (
                <button
                  key={d.role}
                  type="button"
                  onClick={() => setForm({ email: d.email, password: d.password })}
                  className="w-full flex items-center justify-between text-xs bg-field-50 hover:bg-field-100 rounded-lg px-3 py-2 text-left transition-colors"
                >
                  <span className="font-medium text-ink">{d.role}</span>
                  <span className="font-mono text-muted">{d.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-muted mt-5">
          Don't have an account? <Link to="/register" className="text-field-700 font-medium hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
