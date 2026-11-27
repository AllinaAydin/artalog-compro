import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { ContactInfo, HeroSlide, LegalInfo, PageId } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface HeroCarouselProps {
  contact: ContactInfo;
  legal: LegalInfo;
  slides: HeroSlide[];
  intervalSeconds: number;
  onNavigate: (page: PageId) => void;
}

export function HeroCarousel({
  contact,
  legal,
  slides,
  intervalSeconds,
  onNavigate,
}: HeroCarouselProps) {
  const safeSlides = slides.length > 0 ? slides : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const clampedIndex = activeIndex >= safeSlides.length ? 0 : activeIndex;
  const intervalMs = Math.max(2000, (intervalSeconds || 4) * 1000);

  useEffect(() => {
    if (safeSlides.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [safeSlides.length, intervalMs, isPaused]);

  const handlePrev = () => {
    if (safeSlides.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  };

  const handleNext = () => {
    if (safeSlides.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % safeSlides.length);
  };

  const currentSlide = safeSlides[clampedIndex];

  const quickPages: { id: PageId; kicker: string; title: string; desc: string }[] = [
    {
      id: 'tentang-perusahaan',
      kicker: 'Profil Perusahaan',
      title: 'Tentang, Visi, Legalitas & Keunggulan',
      desc: 'Kenali rekam jejak PT Armada Transport Logistik sejak 2022 beserta dokumen resmi NIB & NPWP.',
    },
    {
      id: 'layanan',
      kicker: '03 Layanan Utama',
      title: 'Darat, Laut (LCT & Tongkang) & PBM',
      desc: 'Solusi transportasi terpadu untuk muatan Oversize Load dan Over Dimensional Cargo (ODC).',
    },
    {
      id: 'portofolio',
      kicker: 'Rekam Jejak Proyek',
      title: 'Portofolio Penanganan Kargo',
      desc: 'Studi pelaksanaan mobilisasi piling, alat berat tambang, hingga instalasi tangki industri.',
    },
    {
      id: 'galeri',
      kicker: '36 Dokumentasi',
      title: 'Galeri Armada & Lapangan',
      desc: 'Dokumentasi unit tractor head, lowbed multi-axle, kapal LCT, crane, dan site proyek.',
    },
  ];

  return (
    <>
      {/* Full-Page / Full-Viewport 4-Slide Auto-Rotating Hero */}
      <section
        className="relative w-full min-h-screen bg-slate-950 overflow-hidden flex flex-col justify-between"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-roledescription="carousel"
        aria-label="Dokumentasi operasional utama ARTALOG"
      >
        {/* Full-Bleed Slide Images */}
        {safeSlides.map((slide, idx) => {
          const isActive = idx === clampedIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SafeImage
                src={slide.imageUrl}
                alt={slide.title}
                className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out ${
                  isActive ? 'scale-100' : 'scale-105'
                }`}
                fallbackLabel={slide.title}
              />
              {/* Editorial scrim ensuring high contrast across full-screen images & top header */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/55"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0B1F5C]/80 via-[#0B1F5C]/35 to-transparent"
                aria-hidden="true"
              />
            </div>
          );
        })}

        {/* Top Bar Inside Full-Page Hero: Slide Tag + Controls (offset below fixed 64px header) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium text-white bg-slate-950/60 backdrop-blur-md border border-white/15 px-3.5 py-2 rounded-lg">
            <span className="font-mono tabular-nums font-bold text-amber-400">
              {String(clampedIndex + 1).padStart(2, '0')} /{' '}
              {String(safeSlides.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{currentSlide?.tag || 'Operasional'}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline text-blue-200">{contact.specialtyBadge}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Lanjutkan rotasi otomatis' : 'Jeda rotasi otomatis'}
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-slate-950/60 hover:bg-slate-950/85 border border-white/15 text-white backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Gambar sebelumnya"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-slate-950/60 hover:bg-slate-950/85 border border-white/15 text-white backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Gambar berikutnya"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-slate-950/60 hover:bg-slate-950/85 border border-white/15 text-white backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center-Bottom Editorial Content + 4 Slide Selectors */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 mt-auto">
          <div className="max-w-3xl text-white">
            <div className="w-12 h-1 bg-amber-400 rounded-full mb-4" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-blue-200">
              {contact.companyName} · {currentSlide?.locationLabel || contact.tagline}
            </p>
            <h1
              className="mt-2.5 text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-white"
              style={{ textWrap: 'balance' }}
            >
              {currentSlide?.title || contact.companyName}
            </h1>
            <p className="mt-4 text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {currentSlide?.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-white text-blue-950 hover:bg-blue-50 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Minta Penawaran</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('layanan')}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-lg border border-white/40 bg-slate-950/35 hover:bg-white/15 text-white text-sm font-semibold backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Lihat Layanan
              </button>
            </div>
          </div>

          {/* 4-Slide Selector Bar */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {safeSlides.map((slide, idx) => {
              const active = idx === clampedIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Tampilkan slide ${idx + 1}: ${slide.tag}`}
                  className={`text-left p-3 rounded-xl transition-colors cursor-pointer backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? 'bg-white/20 border border-white/30 text-white'
                      : 'bg-slate-950/50 hover:bg-slate-950/70 border border-white/10 text-slate-300'
                  }`}
                >
                  <div className="h-1 w-full bg-white/25 rounded-full overflow-hidden mb-2">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        active ? 'bg-amber-400 w-full' : 'bg-transparent w-0'
                      }`}
                    />
                  </div>
                  <span className="block text-xs font-semibold truncate">
                    {String(idx + 1).padStart(2, '0')}. {slide.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lower Summary Band: Corporate Credentials & Quick Page Links */}
      <section className="bg-slate-50 py-10 lg:py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 rounded-xl overflow-hidden border border-slate-200">
            <div className="bg-white p-4 sm:p-5">
              <p className="text-xs text-slate-500">Nomor Induk Berusaha</p>
              <p className="mt-1 text-base sm:text-lg font-bold font-mono tabular-nums text-blue-950">
                {legal.nibNumber}
              </p>
            </div>
            <div className="bg-white p-4 sm:p-5">
              <p className="text-xs text-slate-500">Klasifikasi KBLI (JPT)</p>
              <p className="mt-1 text-base sm:text-lg font-bold font-mono tabular-nums text-blue-950">
                {legal.kbliCode} · {legal.kbliRisk}
              </p>
            </div>
            <div className="bg-white p-4 sm:p-5">
              <p className="text-xs text-slate-500">Status &amp; Cakupan</p>
              <p className="mt-1 text-base sm:text-lg font-bold text-blue-950">
                {legal.investmentStatus} · Seluruh Indonesia
              </p>
            </div>
            <div className="bg-white p-4 sm:p-5">
              <p className="text-xs text-slate-500">NPWP Badan Resmi</p>
              <p className="mt-1 text-base sm:text-lg font-bold font-mono tabular-nums text-blue-950">
                {legal.npwp15}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickPages.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="group text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-700 transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-800">
                    {card.kicker}
                  </p>
                  <h2 className="mt-2 text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900">
                  <span>Buka Halaman</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
