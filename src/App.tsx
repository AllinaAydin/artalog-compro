import { useEffect, useState } from 'react';
import { AboutAndVisionSection } from './components/AboutAndVisionSection.tsx';
import { AdminAuthModal } from './components/AdminAuthModal.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { ContactAndFooter } from './components/ContactAndFooter.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { Footer } from './components/Footer.tsx';
import { GallerySection } from './components/GallerySection.tsx';
import { HeroCarousel } from './components/HeroCarousel.tsx';
import { LegalitySection } from './components/LegalitySection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PortfolioSection } from './components/PortfolioSection.tsx';
import { ServicesAndAdvantagesSection } from './components/ServicesAndAdvantagesSection.tsx';
import { DEFAULT_SITE_CONTENT } from './data/defaultContent.ts';
import type { PageId, SiteContent } from './types/content.ts';

const VALID_PAGES: PageId[] = [
  'beranda',
  'tentang-perusahaan',
  'visi-misi',
  'legalitas',
  'nilai-perusahaan',
  'kelebihan',
  'layanan',
  'portofolio',
  'galeri',
  'kontak',
];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'beranda';
}

export default function App() {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'public' | 'admin'>('public');

  useEffect(() => {
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SiteContent | null) => {
        if (data && data.contact && Array.isArray(data.heroSlides)) {
          setContent({
            ...DEFAULT_SITE_CONTENT,
            ...data,
            portfolios: data.portfolios ?? DEFAULT_SITE_CONTENT.portfolios,
          });
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_SITE_CONTENT already initialized
      });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdmin = () => {
    if (adminToken) {
      setViewMode('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleAuthenticated = (token: string) => {
    setAdminToken(token);
    setAuthModalOpen(false);
    setViewMode('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network errors during logout cleanup
    }
    setAdminToken(null);
    setViewMode('public');
  };

  if (viewMode === 'admin' && adminToken) {
    return (
      <AdminDashboard
        content={content}
        token={adminToken}
        onContentSaved={(updated) => setContent(updated)}
        onExitToSite={() => {
          setViewMode('public');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        brandShort={content.contact.brandShort}
        activePage={activePage}
        isAuthenticated={Boolean(adminToken)}
        onNavigate={handleNavigate}
        onOpenAdmin={handleOpenAdmin}
      />

      <main className={`flex-1 ${activePage === 'beranda' ? '' : 'pt-16'}`}>
        {activePage === 'beranda' && (
          <HeroCarousel
            contact={content.contact}
            legal={content.legal}
            slides={content.heroSlides}
            intervalSeconds={content.heroIntervalSeconds}
            onNavigate={handleNavigate}
          />
        )}

        {(activePage === 'tentang-perusahaan' ||
          activePage === 'visi-misi' ||
          activePage === 'nilai-perusahaan') && (
          <AboutAndVisionSection content={content} page={activePage} />
        )}

        {activePage === 'legalitas' && <LegalitySection legal={content.legal} />}

        {(activePage === 'layanan' || activePage === 'kelebihan') && (
          <ServicesAndAdvantagesSection content={content} page={activePage} />
        )}

        {activePage === 'portofolio' && (
          <PortfolioSection
            portfolios={content.portfolios ?? DEFAULT_SITE_CONTENT.portfolios ?? []}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'galeri' && <GallerySection items={content.gallery} />}

        {activePage === 'kontak' && <ContactAndFooter contact={content.contact} />}
      </main>

      <Footer
        contact={content.contact}
        onNavigate={handleNavigate}
        onOpenAdmin={handleOpenAdmin}
      />

      <AdminAuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />

      <FloatingWhatsApp
        phone={content.contact.phone}
        companyName={content.contact.companyName}
      />
    </div>
  );
}
