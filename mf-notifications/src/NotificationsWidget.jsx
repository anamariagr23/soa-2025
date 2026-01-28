

import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_ORIGIN = "http://localhost:3010";
const USER_ID = "1";

export default function NotificationsWidget() {
  const [token, setToken] = useState("");
  const [events, setEvents] = useState([]);
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);

  function log(type, message, extra, source = "system") {
    setEvents((prev) => [{ type, message, extra, source, ts: new Date().toISOString() }, ...prev]);
  }

  const connect = () => {
    const t = (token || "").trim();
    if (!t) return log("error", "Missing token - paste from Postman first");

    if (socketRef.current) {
      socketRef.current.removeAllListeners();
      socketRef.current.close();
      socketRef.current = null;
    }

    const s = io(SOCKET_ORIGIN, {
      path: "/socket.io/",
      transports: ["websocket", "polling"],
      auth: { token: t, userId: USER_ID },
      query: { token: t, userId: USER_ID },
      reconnection: true,
      reconnectionAttempts: 10,
      timeout: 8000,
      withCredentials: true,
    });

    socketRef.current = s;
    
    s.on("connect", () => {
      setConnected(true);
      log("system", `WebSocket connected (${s.id})`, null, "websocket");
    });
    
    s.on("disconnect", (reason) => {
      setConnected(false);
      log("system", `Disconnected: ${reason}`, null, "websocket");
    });
    
    s.on("connect_error", (err) => {
      setConnected(false);
      log("error", err.message, null, "websocket");
    });
    
    s.on("notification", (data) => {
      // These come from RabbitMQ → Notification Service → WebSocket
      log("notification", data?.message || "Notification received", data, "rabbitmq");
    });
    
    s.on("message", (data) => log("message", data?.message || "Message received", data, "websocket"));
  };

  useEffect(() => () => {
    if (socketRef.current) {
      socketRef.current.removeAllListeners();
      socketRef.current.close();
      socketRef.current = null;
    }
  }, []);

  function formatMessage(e) {
    if (e.type === "notification") return `📝 ${e.message}`;
    if (e.type === "system") return `⚙️ ${e.message}`;
    if (e.type === "error") return `⚠️ ${e.message}`;
    return e.message;
  }
  
  function getSourceBadge(source) {
    if (source === "rabbitmq") return <span className="source-badge rabbitmq">🐰 RabbitMQ</span>;
    if (source === "websocket") return <span className="source-badge websocket">🔌 WebSocket</span>;
    return <span className="source-badge">📡 System</span>;
  }

  return (
    <div>
      {/* Micro-Frontend Badge */}
      <div className="badge badge-mf">⚛️ Micro-Frontend: mf-notifications (:5175)</div>
      
      <h2>🔔 Real-Time Notifications</h2>
      
      {/* WebSocket Status */}
      <div className={`badge ${connected ? "badge-connected" : "badge-disconnected"}`}>
        {connected ? "🟢 WebSocket Connected" : "🔴 WebSocket Disconnected"}
      </div>
      
      <p style={{ color: "var(--muted)", marginBottom: 12 }}>
        Flow: Task Service → RabbitMQ → Notification Service → WebSocket
      </p>

      <div className="task-input-row">
        <input
          placeholder="Paste JWT token from Postman..."
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <button onClick={() => connect()}>
          Connect
        </button>
      </div>

      {events.length === 0 ? (
        <p>No notifications yet. Connect WebSocket then create a task.</p>
      ) : (
        <ul className="activity-feed">
          {events.map((e, idx) => (
            <li key={idx} className={`activity-item ${e.type}`}>
              {/* Source Badge - Shows RabbitMQ or WebSocket */}
              {getSourceBadge(e.source)}
              <div className="activity-message">{formatMessage(e)}</div>
              <div className="activity-time">{new Date(e.ts).toLocaleTimeString()}</div>
            </li>
          ))}
        </ul>
      )}
      
      {/* Technology Tags */}
      <div className="tech-tags">
        <span className="tech-tag">Socket.IO</span>
        <span className="tech-tag">RabbitMQ</span>
        <span className="tech-tag">WebSocket</span>
      </div>
    </div>
  );
}
