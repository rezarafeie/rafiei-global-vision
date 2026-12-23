
import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import BlackFriday from "./pages/BlackFriday";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundPolicy from "./pages/RefundPolicy";
import SiteLayout from "./components/site/SiteLayout";
import HomeV2 from "./pages/v2/Home";
import ProductsV2 from "./pages/v2/Products";
import { sitePath } from "./data/siteRoutes";
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";

const ConversationConcept = lazy(() => import("./pages/concepts/Conversation"));
const JourneyConcept = lazy(() => import("./pages/concepts/Journey"));
const WindowConcept = lazy(() => import("./pages/concepts/Window"));

// Create a QueryClient for data fetching
const queryClient = new QueryClient();

// This will be the central App component that handles routing and providers
const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Black Friday Landing Page - Standalone */}
              <Route path="/blackfriday" element={<BlackFriday />} />
              
              {/* Public routes */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsAndConditions />} />
                <Route path="/refund" element={<RefundPolicy />} />
              </Route>
              
              {/* Redesigned site, shown next to the current one until it replaces it */}
              <Route element={<SiteLayout />}>
                <Route path={sitePath("/")} element={<HomeV2 />} />
                <Route path={sitePath("/products")} element={<ProductsV2 />} />
                <Route path={sitePath("/about")} element={<About />} />
                <Route path={sitePath("/contact")} element={<Contact />} />
                <Route path={sitePath("/privacy")} element={<div className="english-only"><PrivacyPolicy /></div>} />
                <Route path={sitePath("/terms")} element={<div className="english-only"><TermsAndConditions /></div>} />
                <Route path={sitePath("/refund")} element={<div className="english-only"><RefundPolicy /></div>} />
              </Route>

              {/* Homepage directions under review; the chosen one becomes the redesigned home */}
              <Route path={sitePath("/1")} element={<Suspense fallback={null}><ConversationConcept /></Suspense>} />
              <Route path={sitePath("/2")} element={<Suspense fallback={null}><JourneyConcept /></Suspense>} />
              <Route path={sitePath("/3")} element={<Suspense fallback={null}><WindowConcept /></Suspense>} />

              {/* Auth routes - will be protected once we implement auth */}
              <Route element={<AuthLayout />}>
                {/* These routes will be added once we implement auth */}
              </Route>
              
              {/* Catch-all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
