import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { DashboardLayout } from "@/layouts/dashboard-layout";
import { PlatformDashboard } from "@/features/platform/dashboard/platform-dashboard";
import { SchoolsPage } from "./features/platform/schools/pages/schools-page";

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
          <Route path="/schools" element={<SchoolsPage />} />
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
