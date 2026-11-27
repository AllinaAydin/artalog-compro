import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LayoutDashboard, Lock, Menu, X } from 'lucide-react';
import type { PageId } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface NavbarProps {
  brandShort: string;
  activePage: PageId;
  isAuthenticated: boolean;
  onNavigate: (page: PageId) => void;
  onOpenAdmin: () => void;
}

const TENTANG_SUBMENUS: { id: PageId; label: string }[] = [
  { id: 'tentang-perusahaan', label: 'Tentang Perusahaan' },
  { id: 'visi-misi', label: 'Visi dan Misi' },
  { id: 'legalitas', label: 'Legalitas' },
  { id: 'nilai-perusahaan', label: 'Nilai-nilai Perusahaan' },
  { id: 'kelebihan', label: 'Kelebihan Perusahaan' },
];

const TENTANG_PAGE_IDS = new Set<PageId>(TENTANG_SUBMENUS.map((item) => item.id));

export function Navbar({
  brandShort,
  activePage,
  isAuthenticated,
  onNavigate,
  onOpenAdmin,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tentangDesktopOpen, setTentangDesktopOpen] = useState(false);
  const [tentangMobileOpen, setTentangMobileOpen] = useState(
    TENTANG_PAGE_IDS.has(activePage)
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [activePage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setTentangDesktopOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTentangDesktopOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleSelectPage = (page: PageId) => {
    setTentangDesktopOpen(false);
    setMobileOpen(false);
    onNavigate(page);
  };

  const isTentangActive = TENTANG_PAGE_IDS.has(activePage);
  const isTransparent = activePage === 'beranda' && !isScrolled && !mobileOpen;

  const navLinkClass = (isActive: boolean) => {
    if (isTransparent) {
      return `py-1.5 border-b-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        isActive
          ? 'border-amber-400 text-white font-semibold'
          : 'border-transparent text-white/85 hover:text-white hover:border-white/70'
      }`;
    }
    return `py-1.5 border-b-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
      isActive
        ? 'border-blue-900 text-blue-950 font-semibold'
        : 'border-transparent text-slate-600 hover:border-blue-800 hover:text-blue-950'
    }`;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-slate-950/70 via-slate-950/35 to-transparent border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo Only */}
        <button
          type="button"
          onClick={() => handleSelectPage('beranda')}
          aria-label={`Beranda ${brandShort}`}
          className={`inline-flex items-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 rounded-lg transition-all duration-300 ${
            isTransparent
              ? 'bg-white/95 px-2.5 py-1 shadow-sm focus-visible:ring-white'
              : 'py-1 focus-visible:ring-blue-700'
          }`}
        >
          <SafeImage
            src="/images/artalog/logo_header.png"
            alt={`Logo ${brandShort}`}
            className="h-9 sm:h-10 w-auto object-contain"
            fallbackLabel={brandShort}
          />
        </button>

        {/* Zone 2: Page Navigation Links + Tentang Dropdown */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => handleSelectPage('beranda')}
            className={navLinkClass(activePage === 'beranda')}
          >
            Beranda
          </button>

          {/* Tentang Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setTentangDesktopOpen(true)}
            onMouseLeave={() => setTentangDesktopOpen(false)}
          >
            <button
              type="button"
              onClick={() => setTentangDesktopOpen((prev) => !prev)}
              aria-expanded={tentangDesktopOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 ${navLinkClass(isTentangActive)}`}
            >
              <span>Tentang</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  tentangDesktopOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {tentangDesktopOpen && (
              <div
                role="menu"
                aria-label="Submenu Tentang"
                className="absolute left-0 top-full pt-2 w-60 z-50"
              >
                <div className="rounded-xl bg-white border border-slate-200 shadow-lg py-1.5">
                  {TENTANG_SUBMENUS.map((sub) => {
                    const active = activePage === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectPage(sub.id)}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-50 text-blue-950 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-blue-950'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelectPage('layanan')}
            className={navLinkClass(activePage === 'layanan')}
          >
            Layanan
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('portofolio')}
            className={navLinkClass(activePage === 'portofolio')}
          >
            Portofolio
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('galeri')}
            className={navLinkClass(activePage === 'galeri')}
          >
            Galeri
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('kontak')}
            className={navLinkClass(activePage === 'kontak')}
          >
            Kontak
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
              isTransparent
                ? 'bg-white/15 hover:bg-white/25 text-white border border-white/35 backdrop-blur-md focus-visible:ring-white'
                : 'bg-blue-900 hover:bg-blue-800 text-white border border-transparent focus-visible:ring-blue-700 focus-visible:ring-offset-2'
            }`}
          >
            {isAuthenticated ? (
              <>
                <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dashboard Admin</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Login Admin</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
              isTransparent
                ? 'text-white hover:bg-white/15 focus-visible:ring-white'
                : 'text-slate-700 hover:bg-slate-100 focus-visible:ring-blue-700'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
          <button
            type="button"
            onClick={() => handleSelectPage('beranda')}
            className={`w-full flex items-center min-h-[44px] px-3 rounded-lg text-sm transition-colors cursor-pointer ${
              activePage === 'beranda'
                ? 'bg-blue-50 text-blue-950 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Beranda
          </button>

          {/* Mobile Tentang Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setTentangMobileOpen((prev) => !prev)}
              aria-expanded={tentangMobileOpen}
              className={`w-full flex items-center justify-between min-h-[44px] px-3 rounded-lg text-sm transition-colors cursor-pointer ${
                isTentangActive
                  ? 'bg-blue-50 text-blue-950 font-semibold'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>Tentang</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  tentangMobileOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {tentangMobileOpen && (
              <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1">
                {TENTANG_SUBMENUS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleSelectPage(sub.id)}
                    className={`w-full flex items-center min-h-[42px] px-3 rounded-lg text-sm transition-colors cursor-pointer ${
                      activePage === sub.id
                        ? 'bg-blue-50 text-blue-950 font-semibold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelectPage('layanan')}
            className={`w-full flex items-center min-h-[44px] px-3 rounded-lg text-sm transition-colors cursor-pointer ${
              activePage === 'layanan'
                ? 'bg-blue-50 text-blue-950 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Layanan
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('portofolio')}
            className={`w-full flex items-center min-h-[44px] px-3 rounded-lg text-sm transition-colors cursor-pointer ${
              activePage === 'portofolio'
                ? 'bg-blue-50 text-blue-950 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Portofolio
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('galeri')}
            className={`w-full flex items-center min-h-[44px] px-3 rounded-lg text-sm transition-colors cursor-pointer ${
              activePage === 'galeri'
                ? 'bg-blue-50 text-blue-950 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Galeri
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('kontak')}
            className={`w-full flex items-center min-h-[44px] px-3 rounded-lg text-sm transition-colors cursor-pointer ${
              activePage === 'kontak'
                ? 'bg-blue-50 text-blue-950 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Kontak
          </button>
        </div>
      )}
    </header>
  );
}
