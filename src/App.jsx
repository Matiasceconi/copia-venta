import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Component } from "react";
import { base44 } from "@/api/base44Client";
import { AuthProvider, useAuth } from "@/lib/AuthContext";
import ScrollToTop from "@/components/ScrollToTop";
import UserNotRegisteredError from "@/components/UserNotRegisteredError";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import PublicHome from "@/pages/PublicHome";
import AccessPortal from "@/pages/AccessPortal";
import Layout from "@/components/staff/Layout";
import { WorkspaceProvider } from "@/lib/WorkspaceContext";
import { OrganizationProvider } from "@/lib/OrganizationContext";
import OrganizationGate from "@/components/organization/OrganizationGate";
import Onboarding from "@/pages/Onboarding";
import { PlayerCard360Provider } from "@/components/player/PlayerCard360Context";
import PlayerCard360 from "@/components/player/PlayerCard360";
import Dashboard from "@/pages/Dashboard";
import Sessions from "@/pages/Sessions";
import Catapult from "@/pages/Catapult";
import Tactical from "@/pages/Tactical";
import PerformanceExternalLoad from "@/pages/PerformanceExternalLoad";
import MicrocycleHistory from "@/pages/MicrocycleHistory";
import PerformanceInternalLoad from "@/pages/PerformanceInternalLoad";
import PerformanceMedical from "@/pages/PerformanceMedical";
import PerformanceNutrition from "@/pages/PerformanceNutrition";
import PerformanceMinutes from "@/pages/PerformanceMinutes";
import Team from "@/pages/Team";
import Schedule from "@/pages/Schedule";
import Matches from "@/pages/Matches";
import MatchDetail from "@/pages/MatchDetail";
import PlayerNameManagement from "@/pages/PlayerNameManagement";
import PlantilDiagnostic from "@/pages/PlantilDiagnostic";
import WeeklyPlanner from "@/pages/WeeklyPlanner";
import AdminHub from "@/pages/AdminHub";
import DailySquad from "@/pages/DailySquad";
import Players from "@/pages/Players";
import SquadManager from "@/pages/SquadManager";
import FieldLibrary from "@/pages/FieldLibrary";
import StrengthLibrary from "@/pages/StrengthLibrary";
import UsersAccess from "@/pages/UsersAccess";
import PageNotFound from "@/lib/PageNotFound";

class GlobalErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("GlobalErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6">
          <div className="w-full max-w-sm space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10">
              <span className="text-2xl text-red-400">✕</span>
            </div>
            <h2 className="text-lg font-bold text-white">Ocurrió un error inesperado</h2>
            <p className="text-sm text-zinc-400">{this.state.error?.message}</p>
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                Reintentar
              </button>
              <button
                onClick={() => base44.auth.logout(window.location.origin)}
                className="w-full rounded-xl bg-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#07090d]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-800 border-t-emerald-300" />
    </div>
  );
}

function WorkspaceApplication() {
  return (
    <WorkspaceProvider>
      <PlayerCard360Provider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sessions" element={<Sessions />} />
            <Route path="/catapult" element={<Catapult />} />
            <Route path="/tactical" element={<Tactical />} />
            <Route path="/performance/external-load" element={<PerformanceExternalLoad />} />
            <Route path="/gps" element={<PerformanceExternalLoad />} />
            <Route path="/performance/microcycle-history" element={<MicrocycleHistory />} />
            <Route path="/performance/internal-load" element={<PerformanceInternalLoad />} />
            <Route path="/performance/medical" element={<PerformanceMedical />} />
            <Route path="/performance/nutrition" element={<PerformanceNutrition />} />
            <Route path="/performance/minutes" element={<PerformanceMinutes />} />
            <Route path="/team" element={<Team />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/matches/:id" element={<MatchDetail />} />
            <Route path="/player-names" element={<PlayerNameManagement />} />
            <Route path="/plantil-diagnostic" element={<PlantilDiagnostic />} />
            <Route path="/weekly-planner" element={<WeeklyPlanner />} />
            <Route path="/admin" element={<AdminHub />} />
            <Route path="/daily-squad" element={<DailySquad />} />
            <Route path="/players" element={<Players />} />
            <Route path="/squad-manager" element={<SquadManager />} />
            <Route path="/field-library" element={<FieldLibrary />} />
            <Route path="/strength-library" element={<StrengthLibrary />} />
            <Route path="/users-access" element={<UsersAccess />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        <PlayerCard360 />
      </PlayerCard360Provider>
    </WorkspaceProvider>
  );
}

function SignedInApplication() {
  return (
    <OrganizationProvider>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route element={<OrganizationGate />}>
          <Route path="/*" element={<WorkspaceApplication />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </OrganizationProvider>
  );
}

function PublicApplication() {
  const { authError } = useAuth();
  const location = useLocation();

  const knownPublicPath =
    location.pathname === "/" ||
    location.pathname === "/ingresar" ||
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/reset-password";

  if (authError?.type === "user_not_registered" && !knownPublicPath) {
    return <UserNotRegisteredError />;
  }

  return (
    <Routes>
      <Route path="/" element={<PublicHome />} />
      <Route path="/ingresar" element={<AccessPortal />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<Navigate to="/ingresar" replace />} />
    </Routes>
  );
}

function AppShell() {
  const { isAuthenticated, isLoadingAuth, isLoadingPublicSettings } = useAuth();
  const location = useLocation();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <PublicApplication />;
  }

  if (
    location.pathname === "/ingresar" ||
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/reset-password"
  ) {
    return <Navigate to="/" replace />;
  }

  return <SignedInApplication />;
}

function App() {
  return (
    <GlobalErrorBoundary>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <ScrollToTop />
            <AppShell />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </GlobalErrorBoundary>
  );
}

export default App;
