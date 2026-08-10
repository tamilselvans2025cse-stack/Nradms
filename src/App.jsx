import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { ProtectedRoute } from "./components/Layout";
import DashboardLayout from "./components/Layout";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Overview from "./pages/dashboard/Overview";
import Farmers from "./pages/farmers/Farmers";
import Farms from "./pages/farms/Farms";
import Crops from "./pages/crops/Crops";
import Recommendations from "./pages/recommendations/Recommendations";
import Irrigation from "./pages/irrigation/Irrigation";
import Resources from "./pages/resources/Resources";
import Schemes from "./pages/schemes/Schemes";
import Weather from "./pages/weather/Weather";
import Analytics from "./pages/analytics/Analytics";

function RoleGuard({ roles, children }) {
  const { user } = useAuth();
  if (!roles.includes(user.role)) return <Navigate to="/app" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/app" element={<DashboardLayout />}>
                <Route index element={<Overview />} />
                <Route path="farmers" element={<RoleGuard roles={["ROLE_OFFICER", "ROLE_ADMIN"]}><Farmers /></RoleGuard>} />
                <Route path="farms" element={<Farms />} />
                <Route path="crops" element={<Crops />} />
                <Route path="recommendations" element={<RoleGuard roles={["ROLE_FARMER", "ROLE_OFFICER"]}><Recommendations /></RoleGuard>} />
                <Route path="irrigation" element={<Irrigation />} />
                <Route path="resources" element={<Resources />} />
                <Route path="schemes" element={<Schemes />} />
                <Route path="weather" element={<Weather />} />
                <Route path="analytics" element={<Analytics />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
