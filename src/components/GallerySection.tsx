import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { GALLERY_SECTIONS_META } from '../data/defaultContent.ts';
import type { GalleryCategory, GalleryItem } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface GallerySectionProps {
  items: GalleryItem[];
}

const CATEGORIES: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'darat', label: 'Armada Truk & Darat' },
  { id: 'laut', label: 'Armada Kapal & LCT' },
  { id: 'bongkar-muat', label: 'Bongkar Muat & Lifting' },
  { id: 'rekayasa', label: 'Rekayasa Rute & Site' },
];

const CONTAIN_IMAGE_IDS = new Set(['gal-10', 'gal-11', 'gal-28', 'gal-29']);

function isDocumentOrDiagram(item: GalleryItem): boolean {
  if (CONTAIN_IMAGE_IDS.has(item.id)) return true;
  return (
    item.imageUrl.includes('gal_10') ||
    item.imageUrl.includes('gal_11') ||
    item.imageUrl.includes('gal_28') ||
    item.imageUrl.includes('gal_29')
  );
}

export function GallerySection({ items }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | GalleryCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const groupedSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GALLERY_SECTIONS_META.filter(
      (meta) => activeCategory === 'all' || meta.id === activeCategory
    )
      .map((meta) => {
        const sectionItems = items.filter((item) => {
          if (item.category !== meta.id) return false;
          if (!q) return true;
          return (
            item.title.toLowerCase().includes(q) ||
            item.tag.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.number.toLowerCase().includes(q)
          );
        });
        return { meta, items: sectionItems };
      })
      .filter((group) => group.items.length > 0);
  }, [items, activeCategory, searchQuery]);

  const flatFilteredItems = useMemo(
    () => groupedSections.flatMap((group) => group.items),
    [groupedSections]
  );

  const itemIndexById = useMemo(() => {
    const map = new Map<string, number>();
    flatFilteredItems.forEach((item, idx) => {
      map.set(item.id, idx);
    });
    return map;
  }, [flatFilteredItems]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null || flatFilteredItems.length === 0
            ? null
            : (prev - 1 + flatFilteredItems.length) % flatFilteredItems.length
        );
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null || flatFilteredItems.length === 0
            ? null
            : (prev + 1) % flatFilteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, flatFilteredItems.length]);

  const activeItem =
    selectedIndex !== null && flatFilteredItems[selectedIndex]
      ? flatFilteredItems[selectedIndex]
      : null;

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="pb-6 border-b border-blue-900/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
              Dokumentasi Armada &amp; Proyek
            </p>
            <h1
              className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Galeri Operasional ARTALOG
            </h1>
          </div>
          <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
            Total {items.length} Dokumentasi Lapangan
          </p>
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200"
            role="tablist"
            aria-label="Filter kategori galeri"
          >
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? items.length
                  : items.filter((item) => item.category === cat.id).length;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedIndex(null);
              }}
              placeholder="Cari unit, lokasi, atau kargo..."
              aria-label="Cari dokumentasi galeri"
              className="w-full pl-10 pr-4 py-2.5 min-h-[42px] text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>
        </div>

        {/* Grouped Gallery Sections matching PDF Pages 10-13 */}
        {groupedSections.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
            <p className="text-base font-semibold text-slate-800">
              Tidak ada dokumentasi yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2.5 min-h-[44px] rounded-lg bg-blue-900 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer"
            >
              Tampilkan Semua Foto
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-16">
            {groupedSections.map(({ meta, items: sectionItems }) => {
              const totalCategoryCount = items.filter((i) => i.category === meta.id).length;
              return (
                <div key={meta.id} className="space-y-6">
                  {/* PDF Section Header */}
                  <div className="pb-4 border-b-2 border-blue-900/20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-widest uppercase text-blue-800">
                        {meta.badge}
                      </p>
                      <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                        {meta.title}
                      </h2>
                    </div>
                    <div className="inline-flex flex-col sm:items-end px-4 py-2 rounded-xl border border-blue-200 bg-blue-50/50 self-start sm:self-auto shrink-0">
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-blue-800">
                        {meta.partLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-800 tabular-nums">
                        {String(sectionItems.length).padStart(2, '0')} Foto{' '}
                        {sectionItems.length !== totalCategoryCount
                          ? `(dari ${totalCategoryCount})`
                          : `· Total ${items.length}`}
                      </span>
                    </div>
                  </div>

                  {/* PDF Intro Banner */}
                  <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-5 sm:p-6">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {meta.heading}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{meta.description}</p>
                  </div>

                  {/* 3-Column Photo Grid with Full Unclipped Descriptions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sectionItems.map((item) => {
                      const flatIdx = itemIndexById.get(item.id) ?? 0;
                      const contain = isDocumentOrDiagram(item);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedIndex(flatIdx)}
                          className="group text-left rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-blue-600 transition-colors flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                        >
                          <div
                            className={`aspect-[4/3] w-full overflow-hidden border-b border-slate-100 ${
                              contain ? 'bg-white p-2' : 'bg-slate-100'
                            }`}
                          >
                            <SafeImage
                              src={item.imageUrl}
                              alt={item.title}
                              className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                                contain ? 'object-contain' : 'object-cover'
                              }`}
                              fallbackLabel={item.title}
                            />
                          </div>
                          <div className="p-5 flex-1 flex flex-col">
                            <p className="text-[11px] font-semibold tracking-wider uppercase text-blue-800">
                              <span className="font-mono tabular-nums">{item.number}</span>
                              <span className="mx-1.5" aria-hidden="true">
                                ·
                              </span>
                              <span>{item.tag}</span>
                            </p>
                            <h4 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                              {item.title}
                            </h4>
                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom Royal Blue Summary Card matching PDF */}
                  <div className="rounded-xl bg-gradient-to-br from-[#0B1F5C] via-[#133287] to-[#1D4ED8] text-white p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-widest uppercase text-blue-200">
                        {meta.leftSummaryLabel}
                      </p>
                      <p className="mt-1.5 text-sm sm:text-base font-semibold text-white leading-snug">
                        {meta.leftSummaryValue}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold tracking-widest uppercase text-blue-200">
                        {meta.rightSummaryLabel}
                      </p>
                      <p className="mt-1.5 text-sm sm:text-base font-semibold text-white leading-snug">
                        {meta.rightSummaryValue}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-800">
                  <span className="font-mono tabular-nums">{activeItem.number}</span> ·{' '}
                  {activeItem.tag}
                </p>
                <h3 className="text-base font-bold text-slate-900 truncate">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup galeri"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[65vh]">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="max-h-[65vh] w-auto object-contain"
                fallbackLabel={activeItem.title}
              />
              {flatFilteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + flatFilteredItems.length) % flatFilteredItems.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % flatFilteredItems.length)
                    }
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-600 leading-relaxed">{activeItem.description}</p>
              <span className="font-mono text-xs text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                {selectedIndex + 1} / {flatFilteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
