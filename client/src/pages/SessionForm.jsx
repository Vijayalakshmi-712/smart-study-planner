import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import Layout from "../components/Layout";
const empty = { subject: "", topic: "", studyDate: "", duration: "30", reminderTime: "09:00" };
export default function SessionForm() {
  const { id } = useParams(); const editing = Boolean(id); const navigate = useNavigate();
  const [form, setForm] = useState(empty); const [error, setError] = useState(""); const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (editing) api(`/sessions/${id}`).then(s => setForm({
      subject: s.subject, topic: s.topic, studyDate: s.studyDate, duration: String(s.duration), reminderTime: s.reminderTime
    })).catch(err => setError(err.message));
  }, [editing, id]);
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      await api(editing ? `/sessions/${id}` : "/sessions", {
        method: editing ? "PUT" : "POST", body: JSON.stringify({ ...form, duration: Number(form.duration) })
      });
      navigate("/dashboard");
    } catch (err) { setError(err.message); } finally { setSaving(false); }
  }
  return <Layout><div className="heading-row"><div><h1>{editing ? "Edit session" : "Add study session"}</h1><p className="muted">Enter your study details below.</p></div><Link className="text-link" to="/dashboard">← Dashboard</Link></div>
    <form className="panel form-panel" onSubmit={submit}>{error && <p className="error">{error}</p>}
      <label>Subject<input name="subject" value={form.subject} onChange={change} required /></label>
      <label>Topic<input name="topic" value={form.topic} onChange={change} required /></label>
      <div className="form-grid">
        <label>Study date<input type="date" name="studyDate" value={form.studyDate} onChange={change} required /></label>
        <label>Duration (minutes)<input type="number" name="duration" min="1" value={form.duration} onChange={change} required /></label>
      </div>
      <label>Reminder time<input type="time" name="reminderTime" value={form.reminderTime} onChange={change} required /></label>
      <div className="form-actions"><button disabled={saving}>{saving ? "Saving..." : "Save session"}</button><Link className="button-link secondary-link" to="/dashboard">Cancel</Link></div>
    </form>
  </Layout>;
}