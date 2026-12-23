import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SessionPopup } from './components/SessionPopup';
import { AboutPage } from './pages/AboutPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogPage } from './pages/BlogPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { DesignServicesPage } from './pages/DesignServicesPage';
import { DevelopServicesPage } from './pages/DevelopServicesPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ManageGrowServicesPage } from './pages/ManageGrowServicesPage';
import { WorkPage } from './pages/WorkPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-32 text-center space-y-6">
        <p className="text-[13px] font-semibold text-[#0D6DF2]">404</p>
        <h1 className="type-h1 text-[#191919]">Page Not Found</h1>
        <p className="type-b2 text-[#404040] max-w-md mx-auto">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[14px] font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  const [successfulSubmissions, setSuccessfulSubmissions] = useState(0);

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-white text-[#404040]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage onSuccessCountChange={setSuccessfulSubmissions} />}
            />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route
              path="/contact"
              element={<ContactPage onSuccessCountChange={setSuccessfulSubmissions} />}
            />
            <Route path="/services/design" element={<DesignServicesPage />} />
            <Route path="/services/develop" element={<DevelopServicesPage />} />
            <Route path="/services/manage-grow" element={<ManageGrowServicesPage />} />
            <Route path="/legal/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/legal/terms" element={<LegalPage type="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <SessionPopup successfulSubmissions={successfulSubmissions} />
      </div>
    </BrowserRouter>
  );
}
