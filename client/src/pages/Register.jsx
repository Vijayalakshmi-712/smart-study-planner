import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../auth";
export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const { login } = useAuth(); const navigate = useNavigate();
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { const data = await api("/auth/register", { method: "POST", body: JSON.stringify(form) }); login(data); navigate("/dashboard"); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <div className="auth-wrap"><form className="panel auth-panel" onSubmit={submit}>
    <h1>Create account</h1><p className="muted">Start organising your study sessions.</p>
    {error && <p className="error">{error}</p>}
    <label>Name<input name="name" value={form.name} onChange={change} required /></label>
    <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
    <label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={change} required /></label>
    <button disabled={busy}>{busy ? "Creating..." : "Register"}</button>
    <p className="muted center">Already registered? <Link to="/login">Login</Link></p>
  </form></div>;
}