import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ScrollToTop from './components/common/ScrollToTop';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import SmoothScrollProvider from './components/common/SmoothScrollProvider';
import BrandIntroAnimation from './components/common/BrandIntroAnimation';
import CustomCursor from './components/common/CustomCursor';
import CursorGlowBackground from './components/common/CursorGlowBackground';
import ErrorBoundary from './components/common/ErrorBoundary';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

const FluidBackgroundCanvas = lazy(() => import('./components/common/FluidBackgroundCanvas'));

// Eagerly loaded primary landing page
import HomePage from './pages/HomePage';

// Lazy-loaded secondary public pages
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

// Lazy-loaded Admin pages
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminOverview = lazy(() => import('./pages/admin/AdminOverview'));
const AdminInquiries = lazy(() => import('./pages/admin/AdminInquiries'));
const AdminPortfolio = lazy(() => import('./pages/admin/AdminPortfolio'));
const AdminReviews = lazy(() => import('./pages/admin/AdminReviews'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

// Public Layout Container
function PublicLayout() {
  const [mountAmbientCanvas, setMountAmbientCanvas] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMountAmbientCanvas(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <SmoothScrollProvider>
        <BrandIntroAnimation />
        {mountAmbientCanvas && (
          <Suspense fallback={null}>
            <FluidBackgroundCanvas />
          </Suspense>
        )}
        <CursorGlowBackground />
        <CustomCursor />
        <div className="flex flex-col min-h-screen bg-[#070709] text-gray-100 selection:bg-electric-500 selection:text-white relative">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<div className="min-h-screen bg-[#070709]" />}>
              <Outlet />
            </Suspense>
          </main>
          <FloatingWhatsApp />
          <Footer />
        </div>
      </SmoothScrollProvider>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Website Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />
            <Route path="industries" element={<IndustriesPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogPostPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="terms" element={<TermsPage />} />
            {/* 404 Fallback */}
            <Route path="*" element={<HomePage />} />
          </Route>

          {/* Admin Authentication */}
          <Route
            path="/admin/login"
            element={
              <Suspense fallback={<div className="min-h-screen bg-[#070709]" />}>
                <AdminLoginPage />
              </Suspense>
            }
          />

          {/* Admin Protected Dashboard */}
          <Route
            path="/admin"
            element={
              <Suspense fallback={<div className="min-h-screen bg-[#070709]" />}>
                <AdminLayout />
              </Suspense>
            }
          >
            <Route index element={<AdminOverview />} />
            <Route path="inquiries" element={<AdminInquiries />} />
            <Route path="portfolio" element={<AdminPortfolio />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
