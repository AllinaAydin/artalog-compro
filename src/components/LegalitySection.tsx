import { useState } from 'react';
import { Eye, FileCheck2, Maximize2, X } from 'lucide-react';
import type { LegalInfo } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface LegalitySectionProps {
  legal: LegalInfo;
}

export function LegalitySection({ legal }: LegalitySectionProps) {
  const [previewDoc, setPreviewDoc] = useState<{ title: string; url: string } | null>(null);

  const nibKbliDocs = [
    {
      badge: 'DOKUMEN 01 · SERTIFIKAT NIB',
      title: `Sertifikat NIB ${legal.nibNumber} · OSS BKPM RI (${legal.nibIssueDate})`,
      url: legal.nibCertImage,
    },
    {
      badge: 'DOKUMEN 02 · LAMPIRAN KBLI',
      title: `Lampiran KBLI ${legal.kbliCode} · ${legal.kbliTitle}`,
      url: legal.kbliLampiranImage,
    },
  ];

  const npwpDocs = [
    {
      title: `Sisi Depan · NPWP ${legal.npwp15} (Terdaftar ${legal.npwpRegisteredDate})`,
      url: legal.npwpFrontImage,
    },
    {
      title: 'Sisi Belakang · Direktorat Jenderal Pajak Kementerian Keuangan RI',
      url: legal.npwpBackImage,
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-blue-900/15">
          <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
            Tentang · Kepatuhan &amp; Perizinan Resmi
          </p>
          <h1
            className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Legalitas Perusahaan — NIB, KBLI &amp; NPWP Badan
          </h1>
          <p className="mt-2 max-w-4xl text-sm sm:text-base text-slate-600 leading-relaxed">
            Sebagai perusahaan jasa transportasi dan logistik yang sah secara hukum di Indonesia, PT Armada Transport Logistik telah terdaftar pada sistem Online Single Submission (OSS) Berbasis Risiko dengan Nomor Induk Berusaha (NIB) resmi serta klasifikasi Jasa Pengurusan Transportasi (KBLI 52291).
          </p>
        </div>

        {/* NIB & KBLI Key Summary (PDF Halaman 08) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-800">
              Nomor Induk Berusaha
            </p>
            <p className="mt-2 text-xl font-extrabold font-mono tabular-nums text-slate-900">
              {legal.nibNumber}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-800">
              Kode KBLI (JPT)
            </p>
            <p className="mt-2 text-xl font-extrabold font-mono tabular-nums text-slate-900">
              {legal.kbliCode} · {legal.kbliRisk}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-800">
              Status Modal &amp; Terbit
            </p>
            <p className="mt-2 text-xl font-extrabold text-slate-900">
              {legal.investmentStatus} · {legal.nibIssueDate}
            </p>
          </div>
        </div>

        {/* Tier 1: Large Portrait NIB & KBLI Documents (PDF Halaman 08) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {nibKbliDocs.map((doc) => (
            <div
              key={doc.title}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs font-bold tracking-wider uppercase text-blue-900">
                  {doc.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewDoc({ title: doc.title, url: doc.url })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-blue-700 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-blue-800" aria-hidden="true" />
                  <span>Perbesar Layar Penuh</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPreviewDoc({ title: doc.title, url: doc.url })}
                className="group relative w-full bg-slate-100 p-4 sm:p-6 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <SafeImage
                  src={doc.url}
                  alt={doc.title}
                  className="w-full max-w-[540px] max-h-[760px] h-auto object-contain rounded-lg bg-white shadow-sm border border-slate-200 group-hover:scale-[1.01] transition-transform duration-200"
                  fallbackLabel={doc.title}
                />
                <div className="absolute inset-0 bg-blue-950/0 group-hover:bg-blue-950/20 transition-colors flex items-end justify-center p-6 pointer-events-none">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-blue-950 text-xs font-semibold shadow-md">
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Klik untuk Perbesar Dokumen
                  </span>
                </div>
              </button>

              <div className="px-5 py-4 border-t border-slate-200 bg-white">
                <p className="text-sm font-semibold text-slate-800 text-center leading-snug">
                  {doc.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Cakupan Legalitas OSS & Hak Akses (PDF Halaman 08 Bottom Banner) */}
        <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#0F286E] to-[#1E40AF] text-white p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-200">
              Cakupan Legalitas OSS
            </p>
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-white">{legal.ossScope}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-200">
              Hak Akses Operasional
            </p>
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-white">
              {legal.operationalRights}
            </p>
          </div>
        </div>

        {/* Tier 2: NPWP Badan Cards (PDF Halaman 09) */}
        <div className="mt-12 pt-8 border-t border-blue-900/15">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
              Legalitas Perpajakan
            </p>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              Kartu NPWP Badan &amp; Identitas Wajib Pajak
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {npwpDocs.map((doc) => (
              <button
                key={doc.title}
                type="button"
                onClick={() => setPreviewDoc(doc)}
                className="group text-left rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden p-4 sm:p-5 flex items-center justify-center">
                  <SafeImage
                    src={doc.url}
                    alt={doc.title}
                    className="max-h-full w-auto object-contain rounded-lg shadow-sm group-hover:scale-[1.02] transition-transform duration-200"
                    fallbackLabel={doc.title}
                  />
                  <div className="absolute inset-0 bg-blue-950/0 group-hover:bg-blue-950/25 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-blue-950 text-xs font-semibold shadow-sm">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      Perbesar Kartu NPWP
                    </span>
                  </div>
                </div>
                <div className="p-4 border-t border-slate-200">
                  <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug text-center">
                    {doc.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Identitas Wajib Pajak Badan Table (PDF Halaman 09) */}
        <div className="mt-8 rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-blue-800" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900">
                Identitas Resmi Wajib Pajak Badan
              </h3>
            </div>
            <span className="text-xs font-semibold tracking-wider uppercase text-blue-900">
              {legal.taxOffice}
            </span>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200">
            <div className="bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Nama Wajib Pajak
              </dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">{legal.taxpayerName}</dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Tanggal Terdaftar
              </dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">{legal.npwpRegisteredDate}</dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Nomor NPWP (15 Digit)
              </dt>
              <dd className="mt-1 text-sm font-bold font-mono tabular-nums text-blue-950">
                {legal.npwp15}
              </dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Nomor NPWP16 (16 Digit)
              </dt>
              <dd className="mt-1 text-sm font-bold font-mono tabular-nums text-blue-950">
                {legal.npwp16}
              </dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Cakupan Legalitas OSS
              </dt>
              <dd className="mt-1 text-sm text-slate-700">{legal.ossScope}</dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Alamat Terdaftar
              </dt>
              <dd className="mt-1 text-sm text-slate-700">{legal.taxpayerAddress}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#0F286E] to-[#1E40AF] text-white p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-200">
            Kepatuhan Perpajakan &amp; Tata Kelola Korporasi
          </p>
          <p className="mt-2 text-lg font-bold text-white">
            Siap Mendukung Administrasi Kontrak &amp; Proyek Skala Besar
          </p>
          <p className="mt-2 text-sm text-blue-100 leading-relaxed max-w-4xl">
            {legal.taxComplianceNote}
          </p>
        </div>
      </div>

      {/* Document Preview Lightbox */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewDoc(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <p className="text-sm font-bold text-slate-900 truncate">{previewDoc.title}</p>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Tutup pratinjau dokumen"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-slate-100 flex items-center justify-center max-h-[85vh] overflow-auto">
              <SafeImage
                src={previewDoc.url}
                alt={previewDoc.title}
                className="max-h-[78vh] w-auto object-contain rounded-lg bg-white shadow-sm"
                fallbackLabel={previewDoc.title}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
