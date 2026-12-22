import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../auth";
export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth(); const navigate = useNavigate();
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { const data = await api("/auth/login", { method: "POST", body: JSON.stringify(form) }); login(data); navigate("/dashboard"); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <div className="auth-wrap"><form className="panel auth-panel" onSubmit={submit}>
    <h1>Welcome back</h1><p className="muted">Log in to manage your study plan.</p>
    {error && <p className="error">{error}</p>}
    <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
    <label>Password<input name="password" type="password" value={form.password} onChange={change} required /></label>
    <button disabled={busy}>{busy ? "Logging in..." : "Login"}</button>
    <p className="muted center">New student? <Link to="/register">Create an account</Link></p>
  </form></div>;
}