import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PlatformDashboard } from "@/pages/platform-dashboard";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-muted-foreground">This module is under development.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<PlatformDashboard />} />
          <Route
            path="/schools"
            element={<PlaceholderPage title="Schools" />}
          />
          <Route
            path="/administrators"
            element={<PlaceholderPage title="Administrators" />}
          />
          <Route
            path="/subscriptions"
            element={<PlaceholderPage title="Subscriptions" />}
          />
          <Route
            path="/settings"
            element={<PlaceholderPage title="Settings" />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
