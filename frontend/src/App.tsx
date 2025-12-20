import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { DashboardLayout } from "./layouts/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import DirectTaxes from "./pages/DirectTaxes";
import IndirectTaxes from "./pages/IndirectTaxes";
import ComplianceScore from "./pages/ComplianceScore";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
          </Route>
          <Route path="/direct-taxes" element={<DashboardLayout />}>
            <Route index element={<DirectTaxes />} />
          </Route>
          <Route path="/indirect-taxes" element={<DashboardLayout />}>
            <Route index element={<IndirectTaxes />} />
          </Route>
          <Route path="/compliance-score" element={<DashboardLayout />}>
            <Route index element={<ComplianceScore />} />
          </Route>
          <Route path="/settings" element={<DashboardLayout />}>
            <Route index element={<Settings />} />
          </Route>
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
