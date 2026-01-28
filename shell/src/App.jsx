import React, { Suspense } from "react";

const TasksWidget = React.lazy(() => import("mf_tasks/TasksWidget"));
const NotificationsWidget = React.lazy(() =>
  import("mf_notifications/NotificationsWidget")
);

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Task App</h1>
        <p className="subtitle">Stay focused. We’ll handle the reminders.</p>
      </header>

      <main className="app-grid">
        <Suspense fallback={<div className="card">Loading tasks…</div>}>
          <section className="card card-primary">
            <TasksWidget />
          </section>
        </Suspense>

        <Suspense fallback={<div className="card">Loading activity…</div>}>
          <section className="card card-secondary">
            <NotificationsWidget />
          </section>
        </Suspense>
      </main>
    </div>
  );
}
