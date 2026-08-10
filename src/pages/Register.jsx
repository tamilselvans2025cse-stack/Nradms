import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Button, Input, Select } from "../components/ui";

export default function Register() {
  const { signUp } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "ROLE_FARMER" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await signUp(form);
      push("Account created — welcome to NRADMS!");
      navigate("/app");
    } catch (err) {
      setError(err.message || "Unable to create account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-parchment grain-bg flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 justify-center mb-6">
          <span className="text-2xl">🌾</span>
          <span className="font-display text-xl text-ink">NRADMS</span>
        </Link>
        <div className="bg-white rounded-2xl border border-field-100 shadow-lg p-7 animate-rise">
          <h1 className="font-display text-2xl text-ink mb-1">Create your account</h1>
          <p className="text-sm text-muted mb-6">Join the platform as a farmer, officer, or administrator.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
            />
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
              placeholder="At least 6 characters"
            />
            <Select
              label="Role"
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            >
              <option value="ROLE_FARMER">Farmer</option>
              <option value="ROLE_OFFICER">Agricultural Officer</option>
              <option value="ROLE_ADMIN">Administrator</option>
            </Select>
            {error && (
              <div className="text-sm text-clay bg-red-50 border border-red-100 rounded-lg px-3 py-2">❌ {error}</div>
            )}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Creating account…" : "Create Account"}
            </Button>
          </form>
        </div>
        <p className="text-center text-sm text-muted mt-5">
          Already have an account? <Link to="/login" className="text-field-700 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
