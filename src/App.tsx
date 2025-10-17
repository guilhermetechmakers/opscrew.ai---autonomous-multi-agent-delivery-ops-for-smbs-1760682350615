import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

// Pages
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import PasswordResetPage from "@/pages/PasswordResetPage";
import EmailVerificationPage from "@/pages/EmailVerificationPage";
import Dashboard from "@/pages/Dashboard";
import ProjectDetail from "@/pages/ProjectDetail";
import ProjectSpinUp from "@/pages/ProjectSpinUp";
import SprintPlanner from "@/pages/SprintPlanner";
import CommsHub from "@/pages/CommsHub";
import ResearchWorkspace from "@/pages/ResearchWorkspace";
import LaunchConsole from "@/pages/LaunchConsole";
import HandoverKB from "@/pages/HandoverKB";
import SupportQueue from "@/pages/SupportQueue";
import BillingCheckout from "@/pages/BillingCheckout";
import Settings from "@/pages/Settings";
import AdminDashboard from "@/pages/AdminDashboard";
import IntakeChat from "@/pages/IntakeChat";
import NotFound from "@/pages/NotFound";

// React Query client with optimal defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="opscrew-theme">
        <BrowserRouter>
          <div className="min-h-screen bg-background text-foreground">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/password-reset" element={<PasswordResetPage />} />
              <Route path="/email-verification" element={<EmailVerificationPage />} />
              <Route path="/intake" element={<IntakeChat />} />
              
              {/* Protected routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/projects/:id/spin-up" element={<ProjectSpinUp />} />
              <Route path="/projects/:id/sprints" element={<SprintPlanner />} />
              <Route path="/comms" element={<CommsHub />} />
              <Route path="/research" element={<ResearchWorkspace />} />
              <Route path="/launch" element={<LaunchConsole />} />
              <Route path="/handover" element={<HandoverKB />} />
              <Route path="/support" element={<SupportQueue />} />
              <Route path="/billing" element={<BillingCheckout />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/admin" element={<AdminDashboard />} />
              
              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Toaster />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
