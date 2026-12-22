
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import Layout from "../components/Layout";

function todayString() {
  const d = new Date();

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function reminderLabel(session) {
  if (session.status === "Completed") return "Completed";

  const now = new Date();
  const today = todayString();

  if (session.studyDate < today) return "Overdue";
  if (session.studyDate > today) return "Upcoming";

  const [h, m] = session.reminderTime.split(":").map(Number);
  const reminder = new Date();
  reminder.setHours(h, m, 0, 0);

  return reminder <= now ? "Due Now" : "Upcoming";
}

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await api("/sessions");
      setSessions(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const today = todayString();

  const todays = useMemo(
    () => sessions.filter(s => s.studyDate === today),
    [sessions, today]
  );

  const completed = todays.filter(
    s => s.status === "Completed"
  );

  const minutes = completed.reduce(
    (sum, s) => sum + Number(s.duration),
    0
  );

  async function toggle(s) {
    try {
      await api(`/sessions/${s._id}`, {
        method: "PUT",
        body: JSON.stringify({
          status:
            s.status === "Completed"
              ? "Pending"
              : "Completed"
        })
      });

      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this study session?")) return;

    try {
      await api(`/sessions/${id}`, {
        method: "DELETE"
      });

      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Layout>
      <div className="heading-row">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Your study plan for today</p>
        </div>

        <Link className="button-link" to="/sessions/new">
          + Add session
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      <section className="stats">
        <div className="panel stat">
          <span className="muted">Today's sessions</span>
          <strong>{todays.length}</strong>
        </div>

        <div className="panel stat">
          <span className="muted">Completed</span>
          <strong>{completed.length}</strong>
        </div>

        <div className="panel stat">
          <span className="muted">Minutes completed</span>
          <strong>{minutes}</strong>
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <h2>Today's schedule</h2>
          <span className="muted">
            {completed.length} / {todays.length} completed
          </span>
        </div>

        {loading ? (
          <p>Loading sessions...</p>
        ) : todays.length === 0 ? (
          <p className="muted">
            No sessions planned for today. Add your first session!
          </p>
        ) : (
          <div className="session-list">
            {todays.map(s => (
              <article className="session" key={s._id}>
                <div className="session-main">
                  <div>
                    <h3>
                      {s.subject}{" "}
                      <span
                        className={`pill ${reminderLabel(s)
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {reminderLabel(s)}
                      </span>
                    </h3>

                    <p>
                      {s.topic} · {s.duration} minutes ·
                      Reminder {s.reminderTime}
                    </p>
                  </div>

                  <div className="actions">
                    <button
                      className="secondary small"
                      onClick={() => toggle(s)}
                    >
                      {s.status === "Completed"
                        ? "Mark as Pending"
                        : "Mark as Completed"}
                    </button>

                    <Link
                      className="text-link"
                      to={`/sessions/${s._id}/edit`}
                    >
                      Edit
                    </Link>

                    <button
                      className="danger small"
                      onClick={() => remove(s._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <h2>All upcoming and past sessions</h2>

        {loading ? (
          <p>Loading sessions...</p>
        ) : sessions.length === 0 ? (
          <p className="muted">
            Your sessions will appear here.
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Subject / Topic</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {sessions.map(s => (
                  <tr key={s._id}>
                    <td>{s.studyDate}</td>

                    <td>
                      {s.subject}
                      <br />
                      <span className="muted">{s.topic}</span>
                    </td>

                    <td>{s.duration} min</td>

                    <td>
  <span
    className={`pill ${reminderLabel(s)
      .toLowerCase()
      .replace(" ", "-")}`}
  >
    {reminderLabel(s)}
  </span>
</td>

                    <td>
                      <div className="actions">
                        <button
                          className="secondary small"
                          onClick={() => toggle(s)}
                        >
                          {s.status === "Completed"
                            ? "Mark Pending"
                            : "Mark Completed"}
                        </button>

                        <Link
                          className="text-link"
                          to={`/sessions/${s._id}/edit`}
                        >
                          Edit
                        </Link>

                        <button
                          className="danger small"
                          onClick={() => remove(s._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Layout>
  );
}
