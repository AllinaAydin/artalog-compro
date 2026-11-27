import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Truck,
  X,
} from 'lucide-react';
import type { PageId, PortfolioItem } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface PortfolioSectionProps {
  portfolios: PortfolioItem[];
  onNavigate: (page: PageId) => void;
}

function getPortfolioImages(item: PortfolioItem): string[] {
  if (Array.isArray(item.imageUrls) && item.imageUrls.length > 0) {
    return item.imageUrls.filter((u) => typeof u === 'string' && u.trim().length > 0);
  }
  return item.imageUrl ? [item.imageUrl] : [];
}

export function PortfolioSection({ portfolios, onNavigate }: PortfolioSectionProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [cardPhotoIndex, setCardPhotoIndex] = useState<Record<string, number>>({});
  const [modalPhotoIndex, setModalPhotoIndex] = useState(0);

  const openProjectModal = (item: PortfolioItem, initialIdx: number) => {
    setSelectedProject(item);
    setModalPhotoIndex(initialIdx);
  };

  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-blue-900/15">
          <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
            Rekam Jejak Proyek
          </p>
          <h1
            className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Portofolio Proyek &amp; Penanganan Kargo ODC
          </h1>
        </div>

        <p className="mt-6 max-w-4xl text-base text-slate-600 leading-relaxed">
          Berikut adalah dokumentasi pelaksanaan proyek logistik darat, pelayaran LCT/tongkang, bongkar muat pelabuhan, dan heavy lifting yang ditangani oleh PT Armada Transport Logistik di berbagai wilayah Indonesia.
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {portfolios.map((item) => {
            const images = getPortfolioImages(item);
            const activeIdx = Math.min(cardPhotoIndex[item.id] ?? 0, Math.max(0, images.length - 1));
            const activeSrc = images[activeIdx] || item.imageUrl;

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Main Photo Slider */}
                  <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={activeSrc}
                      alt={`${item.title} — Foto ${activeIdx + 1}`}
                      className="w-full h-full object-cover"
                      fallbackLabel={item.title}
                    />

                    {images.length > 1 && (
                      <>
                        <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/75 text-white text-[11px] font-mono font-semibold tabular-nums backdrop-blur-sm">
                          <Images className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {activeIdx + 1}/{images.length}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setCardPhotoIndex((prev) => ({
                              ...prev,
                              [item.id]: (activeIdx - 1 + images.length) % images.length,
                            }))
                          }
                          aria-label="Foto proyek sebelumnya"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setCardPhotoIndex((prev) => ({
                              ...prev,
                              [item.id]: (activeIdx + 1) % images.length,
                            }))
                          }
                          aria-label="Foto proyek berikutnya"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Multi-Photo Thumbnail Strip */}
                  {images.length > 1 && (
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
                      {images.map((imgUrl, imgIdx) => {
                        const isSelected = imgIdx === activeIdx;
                        return (
                          <button
                            key={`${item.id}-thumb-${imgIdx}`}
                            type="button"
                            onClick={() =>
                              setCardPhotoIndex((prev) => ({ ...prev, [item.id]: imgIdx }))
                            }
                            aria-label={`Pilih foto ${imgIdx + 1} dari ${item.title}`}
                            className={`relative w-16 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'border-blue-700 ring-1 ring-blue-700'
                                : 'border-slate-200 opacity-75 hover:opacity-100'
                            }`}
                          >
                            <SafeImage
                              src={imgUrl}
                              alt={`${item.title} thumbnail ${imgIdx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-800">
                      <span>{item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.sector}</span>
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-slate-900">{item.title}</h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.summary}</p>

                    <div className="mt-4 pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="text-slate-800">Rute:</strong> {item.route}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Truck className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="text-slate-800">Armada:</strong> {item.fleet}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openProjectModal(item, activeIdx)}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    Lihat Ruang Lingkup Proyek
                  </button>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {images.length} Foto Proyek
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal with Multi-Photo Viewer */}
      {selectedProject && (() => {
        const modalImages = getPortfolioImages(selectedProject);
        const safeModalIdx = Math.min(modalPhotoIndex, Math.max(0, modalImages.length - 1));
        const modalSrc = modalImages[safeModalIdx] || selectedProject.imageUrl;

        return (
          <div
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-800">
                    {selectedProject.code}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">{selectedProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup detail proyek"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                <div>
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-950 border border-slate-200 flex items-center justify-center">
                    <SafeImage
                      src={modalSrc}
                      alt={`${selectedProject.title} — Foto ${safeModalIdx + 1}`}
                      className="w-full h-full object-contain"
                    />
                    {modalImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setModalPhotoIndex(
                              (safeModalIdx - 1 + modalImages.length) % modalImages.length
                            )
                          }
                          aria-label="Foto sebelumnya"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setModalPhotoIndex((safeModalIdx + 1) % modalImages.length)
                          }
                          aria-label="Foto berikutnya"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {modalImages.length > 1 && (
                    <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                      {modalImages.map((imgUrl, idx) => (
                        <button
                          key={`modal-thumb-${idx}`}
                          type="button"
                          onClick={() => setModalPhotoIndex(idx)}
                          className={`w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 cursor-pointer transition-all ${
                            idx === safeModalIdx
                              ? 'border-blue-700 ring-1 ring-blue-700'
                              : 'border-slate-200 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <SafeImage
                            src={imgUrl}
                            alt={`${selectedProject.title} ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{selectedProject.summary}</p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <p>
                    <strong className="text-slate-900">Sektor:</strong> {selectedProject.sector}
                  </p>
                  <p>
                    <strong className="text-slate-900">Rute Operasi:</strong>{' '}
                    {selectedProject.route}
                  </p>
                  <p>
                    <strong className="text-slate-900">Armada &amp; Peralatan:</strong>{' '}
                    {selectedProject.fleet}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Ruang Lingkup &amp; Realisasi Lapangan
                  </p>
                  <ul className="space-y-2">
                    {selectedProject.deliverables.map((deliv, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    onNavigate('kontak');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer"
                >
                  Konsultasikan Proyek Serupa
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
