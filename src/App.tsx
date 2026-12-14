import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Demo from "./pages/Demo";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import Onboarding from "./pages/Onboarding";
import Profile from "./pages/Profile";
import Shop from "./pages/Shop";
import ShopOperate from "./pages/ShopOperate";
import ArtistDashboard from "./pages/ArtistDashboard";
import VoidSounds from "./pages/VoidSounds";
import Artists from "./pages/Artists";

import OwnerDashboard from "./pages/OwnerDashboard";
import ModeratorDashboard from "./pages/ModeratorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Showcase from "./pages/Showcase";
import { Navigate } from "react-router-dom";
import CustomizationGallery from "./pages/CustomizationGallery";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import RefundPolicy from "./pages/RefundPolicy";
import ArtistTerms from "./pages/ArtistTerms";
import NotFound from "./pages/NotFound";
import InstallPrompt from "./components/InstallPrompt";
import MobileTabBar from "./components/MobileTabBar";
import Discover from "./pages/Discover";
import Apply from "./pages/Apply";
import MembershipReview from "./pages/MembershipReview";
import CommandPalette from "./components/CommandPalette";
import { CursorHalo, RouteVeil } from "@/components/maison/MaisonMotion";
import "@/components/maison/maison-motion.css";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <CommandPalette />
          <RouteVeil />
          <CursorHalo />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/home" element={<Home />} />
            <Route path="/demo" element={<Demo />} />
            <Route path="/showcase" element={<Showcase />} />
            <Route path="/customize" element={<CustomizationGallery />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/signup" element={<Navigate to="/apply" replace />} />
            <Route path="/reset-password" element={<Auth />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/artist-dashboard" element={<ArtistDashboard />} />
            <Route path="/voidsounds" element={<VoidSounds />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/owner" element={<OwnerDashboard />} />
            <Route path="/moderator" element={<ModeratorDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/upgrade" element={<Navigate to="/apply" replace />} />
            <Route path="/membership-review" element={<MembershipReview />} />
            <Route path="/battles" element={<Navigate to="/showcase" replace />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/artist-terms" element={<ArtistTerms />} />
            <Route path="/shop-operate" element={<ShopOperate />} />
            <Route path="/:username/shop" element={<Shop />} />
            <Route path="/:username" element={<Profile />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "/:username" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <MobileTabBar />
          <InstallPrompt />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
