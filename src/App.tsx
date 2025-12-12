import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/citizen/Login";
import Register from "./pages/citizen/Register";
import CitizenDashboard from "./pages/citizen/Dashboard";
import AdminDashboard from "./pages/admin/Dashboard";
import WardAdminDashboard from "./pages/ward-admin/Dashboard";
import BirthCertificate from "./pages/citizen/services/BirthCertificate";
import DeathCertificate from "./pages/citizen/services/DeathCertificate";
import MarriageRegistration from "./pages/citizen/services/MarriageRegistration";
import RecommendationLetter from "./pages/citizen/services/RecommendationLetter";
import LandInquiry from "./pages/citizen/services/LandInquiry";
import SubmitComplaint from "./pages/citizen/complaints/SubmitComplaint";
import ComplaintList from "./pages/citizen/complaints/ComplaintList";
import ComplaintDetail from "./pages/citizen/complaints/ComplaintDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Citizen Routes */}
          <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
          <Route path="/citizen/services/birth-certificate" element={<BirthCertificate />} />
          <Route path="/citizen/services/death-certificate" element={<DeathCertificate />} />
          <Route path="/citizen/services/marriage" element={<MarriageRegistration />} />
          <Route path="/citizen/services/recommendation" element={<RecommendationLetter />} />
          <Route path="/citizen/services/land-inquiry" element={<LandInquiry />} />
          <Route path="/citizen/complaints" element={<ComplaintList />} />
          <Route path="/citizen/complaints/submit" element={<SubmitComplaint />} />
          <Route path="/citizen/complaints/:id" element={<ComplaintDetail />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          
          {/* Ward Admin Routes */}
          <Route path="/ward-admin/dashboard" element={<WardAdminDashboard />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
