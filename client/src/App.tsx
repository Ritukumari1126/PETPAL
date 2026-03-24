import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

import {ServicesSection} from "./components/ServicesSection";

import GpsTracker from "./pages/services/GpsTracker";
import AiAssistant from "./pages/services/AiAssistant";
import CommunityChat from "./pages/services/CommunityChat";
import VetConsult from "./pages/services/VetConsult";
import DietPlan from "./pages/services/DietPlan";
// import HealthTracking from "./pages/services/HealthTracking";
import Payments from "./pages/services/Payments";
import Insurance from "./pages/services/Insurance";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* <Route path="/auth" element={<Auth />} /> */}
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/" element={<ServicesSection />} />
        <Route path="/gps-tracker" element={<GpsTracker />} />
        <Route path="/ai-assistant" element={<AiAssistant />} />
        <Route path="/community-chat" element={<CommunityChat />} />
        <Route path="/vet-consult" element={<VetConsult />} />
        <Route path="/diet-plan" element={<DietPlan />} />
        {/* <Route path="/health-tracking" element={<HealthTracking />} /> */}
        <Route path="/payments" element={<Payments />} />
        <Route path="/insurance" element={<Insurance />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
