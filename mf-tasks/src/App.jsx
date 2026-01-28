

import React, { Suspense, useState, useEffect } from "react";

const TasksWidget = React.lazy(() => import("mf_tasks/TasksWidget"));
const NotificationsWidget = React.lazy(() => import("mf_notifications/NotificationsWidget"));

// Analytics Panel - Shows Kafka stats
function AnalyticsPanel() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  async function fetchStats() {
    try {
      const resp = await fetch("http://localhost:3004/stats");
      if (resp.ok) {
        setStats(await resp.json());
        setError(null);
      } else {
        setError("Analytics service unavailable");
      }
    } catch (e) {
      setError("Cannot connect to Analytics Service");
    }
  }

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 3000); // Refresh every 3s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card analytics-panel">
      <div className="badge badge-kafka">📊 Kafka Consumer: analytics-service (:3004)</div>
      <h3>📈 Event Analytics</h3>
      <p style={{ color: "var(--muted)", fontSize: 12, marginBottom: 12 }}>
        Task Service → Kafka Topic → Analytics Service
      </p>
      
      {error ? (
        <p style={{ color: "var(--danger)" }}>{error}</p>
      ) : stats ? (
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Events</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{stats.byType?.["task.created"] || 0}</div>
            <div className="stat-label">Tasks Created</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{stats.byType?.["task.updated"] || 0}</div>
            <div className="stat-label">Tasks Updated</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{stats.byType?.["task.deleted"] || 0}</div>
            <div className="stat-label">Tasks Deleted</div>
          </div>
        </div>
      ) : (
        <p>Loading stats...</p>
      )}
      
      <div className="tech-tags">
        <span className="tech-tag">Kafka</span>
        <span className="tech-tag">Zookeeper</span>
        <span className="tech-tag">Event Streaming</span>
      </div>
    </div>
  );
}

// Architecture Info Panel
function ArchitecturePanel() {
  return (
    <div className="card architecture-panel">
      <h3>🏗️ System Architecture</h3>
      <div className="arch-grid">
        <div className="arch-item">
          <span className="arch-icon">🔐</span>
          <span className="arch-label">JWT Auth</span>
          <span className="arch-file">api-gateway/</span>
        </div>
        <div className="arch-item">
          <span className="arch-icon">⚖️</span>
          <span className="arch-label">Nginx LB</span>
          <span className="arch-file">nginx.conf</span>
        </div>
        <div className="arch-item">
          <span className="arch-icon">🐰</span>
          <span className="arch-label">RabbitMQ</span>
          <span className="arch-file">task-service/rabbitmq.js</span>
        </div>
        <div className="arch-item">
          <span className="arch-icon">📨</span>
          <span className="arch-label">Kafka</span>
          <span className="arch-file">task-service/kafka.js</span>
        </div>
        <div className="arch-item">
          <span className="arch-icon">⚡</span>
          <span className="arch-label">FaaS</span>
          <span className="arch-file">faas-function/</span>
        </div>
        <div className="arch-item">
          <span className="arch-icon">🐳</span>
          <span className="arch-label">Docker</span>
          <span className="arch-file">docker-compose.yml</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="badge badge-shell">🐚 Shell Host (:5173) - Module Federation</div>
        <h1>Task Management System</h1>
        <p className="subtitle">Microservices • RabbitMQ • Kafka • FaaS • Micro-Frontends</p>
      </header>

      <main className="app-grid-3">
        {/* Tasks Panel */}
        <Suspense fallback={<div className="card">Loading tasks micro-frontend…</div>}>
          <section className="card card-primary">
            <TasksWidget />
          </section>
        </Suspense>

        {/* Notifications Panel */}
        <Suspense fallback={<div className="card">Loading notifications micro-frontend…</div>}>
          <section className="card card-secondary">
            <NotificationsWidget />
          </section>
        </Suspense>

        {/* Analytics Panel (Kafka) */}
        <AnalyticsPanel />
      </main>

      {/* Architecture Info */}
      <ArchitecturePanel />
      
      {/* Docker Status */}
      <div className="card docker-panel">
        <h3>🐳 Docker Containers</h3>
        <div className="docker-grid">
          <span className="docker-tag">rabbitmq:3-management</span>
          <span className="docker-tag">confluentinc/cp-kafka:7.5.0</span>
          <span className="docker-tag">confluentinc/cp-zookeeper:7.5.0</span>
          <span className="docker-tag">nginx:alpine</span>
        </div>
      </div>
    </div>
  );
}
