
import React, { useEffect, useState } from "react";

const API = "http://localhost:3010";
const USER_ID = "1";

export default function TasksWidget() {
  const [token, setToken] = useState("");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [err, setErr] = useState("");
  const [instance, setInstance] = useState(null);

  async function loadTasks() {
    setErr("");
    try {
      const resp = await fetch(`${API}/api/tasks`, {
        method: "GET",
        headers: { 
          Authorization: token ? `Bearer ${token}` : "", 
          "x-user-id": USER_ID 
        },
      });
      
      setInstance(resp.headers.get("X-Task-Instance"));
      
      if (!resp.ok) {
        const text = await resp.text().catch(() => "");
        setErr(`Failed to load tasks: ${resp.status} ${text}`);
        return;
      }
      setTasks(await resp.json());
    } catch (e) {
      setErr(`Load failed: ${e.message}`);
    }
  }

  async function createTask() {
    setErr("");
    try {
      const resp = await fetch(`${API}/api/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
          "x-user-id": USER_ID,
        },
        body: JSON.stringify({ title }),
      });
      
      setInstance(resp.headers.get("X-Task-Instance"));
      
      if (!resp.ok) {
        const text = await resp.text().catch(() => "");
        setErr(`Failed to create task: ${resp.status} ${text}`);
        return;
      }
      setTitle("");
      await loadTasks();
    } catch (e) {
      setErr(`Create failed: ${e.message}`);
    }
  }

  return (
    <div>
      {/* Micro-Frontend Badge */}
      <div className="badge badge-mf">⚛️ Micro-Frontend: mf-tasks (:5174)</div>
      
      <h2>📝 My Tasks</h2>
      
      {/* Load Balancer Indicator */}
      {instance && (
        <div className="badge badge-lb">
          ⚖️ Nginx Load Balancer → Instance {instance}
        </div>
      )}
      
      {/* JWT Auth Indicator */}
      <div className={`badge ${token ? "badge-auth" : "badge-noauth"}`}>
        {token ? "🔐 JWT Authenticated" : "🔓 No JWT Token"}
      </div>

      <p style={{ color: "var(--muted)", marginBottom: 12 }}>
        Paste token from Postman (POST /api/auth/login)
      </p>

      {/* Token input + Load button */}
      <div className="task-input-row" style={{ marginBottom: 8 }}>
        <input
          placeholder="Paste JWT token from Postman..."
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <button onClick={() => loadTasks()}>Load</button>
      </div>

      {/* New task input */}
      <div className="task-input-row">
        <input
          placeholder="Add a new task…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={createTask} disabled={!title}>Add</button>
      </div>

      {err && <p style={{ color: "var(--danger)" }}>{err}</p>}

      {tasks.length === 0 ? (
        <p>No tasks yet. Click Load or create a new one.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((t) => (
            <li key={t.id} className={`task-item ${t.completed ? "done" : ""}`}>
              <div>
                <span>{t.title}</span>
                {/* FaaS Summary Display */}
                {t.summary && (
                  <div className="task-summary">
                    ⚡ FaaS Summary: {t.summary}
                  </div>
                )}
              </div>
              {t.completed && <span className="check">✅</span>}
            </li>
          ))}
        </ul>
      )}
      
      {/* Technology Tags */}
      <div className="tech-tags">
        <span className="tech-tag">REST API</span>
        <span className="tech-tag">Express.js</span>
        <span className="tech-tag">FaaS</span>
      </div>
    </div>
  );
}
