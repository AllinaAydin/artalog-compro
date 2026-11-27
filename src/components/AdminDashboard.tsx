import { useEffect, useState } from 'react';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Shield,
  SlidersHorizontal,
  Trash2,
  Truck,
} from 'lucide-react';
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent.ts';
import type { GalleryCategory, InquiryItem, SiteContent } from '../types/content.ts';
import { ImagePickerModal } from './ImagePickerModal.tsx';
import { SafeImage } from './SafeImage.tsx';

interface AdminDashboardProps {
  content: SiteContent;
  token: string;
  onContentSaved: (updated: SiteContent) => void;
  onExitToSite: () => void;
  onLogout: () => void;
}

type AdminSection =
  | 'overview'
  | 'hero'
  | 'profile'
  | 'services'
  | 'portfolios'
  | 'legal-contact'
  | 'gallery'
  | 'inquiries';

const MENU_ITEMS: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'hero', label: 'Carousel Beranda (4 Slide)', icon: SlidersHorizontal },
  { id: 'profile', label: 'Profil, Visi & Misi', icon: Building2 },
  { id: 'services', label: 'Layanan & Keunggulan', icon: Truck },
  { id: 'portfolios', label: 'Portofolio Proyek', icon: Briefcase },
  { id: 'legal-contact', label: 'Legalitas & Kontak', icon: Shield },
  { id: 'gallery', label: 'Kelola Galeri Foto', icon: Images },
  { id: 'inquiries', label: 'Pesan Penawaran', icon: Inbox },
];

export function AdminDashboard({
  content,
  token,
  onContentSaved,
  onExitToSite,
  onLogout,
}: AdminDashboardProps) {
  const [section, setSection] = useState<AdminSection>('overview');
  const [draft, setDraft] = useState<SiteContent>(() => structuredClone(content));
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pickerState, setPickerState] = useState<{
    open: boolean;
    currentUrl: string;
    onApply: (url: string) => void;
  }>({
    open: false,
    currentUrl: '',
    onApply: () => {},
  });

  // Gallery filter in admin
  const [galFilter, setGalFilter] = useState<'all' | GalleryCategory>('all');
  const [galSearch, setGalSearch] = useState('');

  // Inquiries
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loadingInq, setLoadingInq] = useState(false);

  useEffect(() => {
    setDraft(structuredClone(content));
  }, [content]);

  useEffect(() => {
    setLoadingInq(true);
    fetch('/api/admin/inquiries', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: InquiryItem[]) => setInquiries(Array.isArray(data) ? data : []))
      .catch(() => setInquiries([]))
      .finally(() => setLoadingInq(false));
  }, [token]);

  const openImagePicker = (currentUrl: string, onApply: (url: string) => void) => {
    setPickerState({ open: true, currentUrl, onApply });
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveFeedback(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as { content?: SiteContent; error?: string };
      if (!res.ok || !data.content) {
        setSaveFeedback({ type: 'err', msg: data.error || 'Gagal menyimpan perubahan.' });
      } else {
        onContentSaved(data.content);
        setSaveFeedback({
          type: 'ok',
          msg: 'Semua perubahan berhasil disimpan dan langsung tayang di website.',
        });
      }
    } catch {
      setSaveFeedback({ type: 'err', msg: 'Gagal terhubung ke server.' });
    } finally {
      setSaving(false);
    }
  };

  const handleResetToDefault = async () => {
    setSaving(true);
    setSaveFeedback(null);
    try {
      const res = await fetch('/api/admin/reset', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as { content?: SiteContent; error?: string };
      if (!res.ok || !data.content) {
        setSaveFeedback({ type: 'err', msg: data.error || 'Gagal mengembalikan data default.' });
      } else {
        setDraft(structuredClone(data.content));
        onContentSaved(data.content);
        setConfirmReset(false);
        setSaveFeedback({ type: 'ok', msg: 'Konten berhasil dikembalikan sesuai PDF awal.' });
      }
    } catch {
      setSaveFeedback({ type: 'err', msg: 'Gagal terhubung ke server.' });
    } finally {
      setSaving(false);
    }
  };

  const updateInquiryStatus = async (id: string, status: InquiryItem['status']) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { inquiries: InquiryItem[] };
      setInquiries(data.inquiries);
    }
  };

  const deleteInquiry = async (id: string) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = (await res.json()) as { inquiries: InquiryItem[] };
      setInquiries(data.inquiries);
    }
  };

  const currentSectionLabel = MENU_ITEMS.find((m) => m.id === section)?.label || 'Ringkasan';

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Sidebar Desktop */}
      <aside className="lg:w-64 xl:w-72 bg-slate-950 text-slate-200 shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
        <div className="px-5 py-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-base font-extrabold tracking-tight text-white">ARTALOG CMS</p>
            <p className="text-xs text-slate-400 mt-0.5">Panel Pengelola Konten</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Keluar dari Admin"
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 text-xs font-medium text-slate-200 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>

        {/* Navigation Links (horizontal scrollable on mobile, vertical on desktop) */}
        <nav
          aria-label="Menu Admin"
          className="flex lg:flex-col gap-1 p-3 overflow-x-auto lg:overflow-x-visible"
        >
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
                {item.id === 'inquiries' && inquiries.filter((i) => i.status === 'baru').length > 0 && (
                  <span className="ml-auto font-mono text-[11px] font-bold text-amber-300 tabular-nums">
                    {inquiries.filter((i) => i.status === 'baru').length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block mt-auto p-4 border-t border-slate-800 space-y-2">
          <button
            type="button"
            onClick={onExitToSite}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl border border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-semibold cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Lihat Website Publik</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/70 text-xs font-medium cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Sesi Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Action Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 truncate">
              Dashboard Admin <span aria-hidden="true">/</span>{' '}
              <span className="font-semibold text-slate-900">{currentSectionLabel}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onExitToSite}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Website</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 min-h-[40px] rounded-lg bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
          </div>
        </header>

        {/* Feedback Banner */}
        {saveFeedback && (
          <div className="px-4 sm:px-8 pt-4">
            <div
              role="status"
              className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-sm font-medium ${
                saveFeedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{saveFeedback.msg}</span>
            </div>
          </div>
        )}

        <main className="p-4 sm:p-8 flex-1 max-w-6xl w-full space-y-6">
          {/* SECTION 1: OVERVIEW */}
          {section === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  Selamat Datang di Pengelola Konten ARTALOG
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Pilih bagian di bawah atau gunakan menu di samping untuk memperbarui teks, gambar carousel beranda, layanan, legalitas, dan galeri proyek. Klik tombol Simpan Perubahan di kanan atas setelah selesai mengedit.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => setSection('hero')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-600 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold text-slate-500">Carousel Beranda</p>
                  <p className="mt-1.5 text-2xl font-extrabold font-mono tabular-nums text-blue-950">
                    {draft.heroSlides.length} Slide
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Berganti otomatis tiap {draft.heroIntervalSeconds} detik
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSection('services')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-600 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold text-slate-500">Layanan &amp; Keunggulan</p>
                  <p className="mt-1.5 text-2xl font-extrabold font-mono tabular-nums text-blue-950">
                    {draft.services.items.length} Layanan
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {draft.advantages.items.length} poin keunggulan utama
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSection('gallery')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-600 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold text-slate-500">Galeri Proyek</p>
                  <p className="mt-1.5 text-2xl font-extrabold font-mono tabular-nums text-blue-950">
                    {draft.gallery.length} Foto
                  </p>
                  <p className="mt-1 text-xs text-slate-600">4 kategori dokumentasi</p>
                </button>

                <button
                  type="button"
                  onClick={() => setSection('inquiries')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-600 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold text-slate-500">Pesan Penawaran</p>
                  <p className="mt-1.5 text-2xl font-extrabold font-mono tabular-nums text-blue-950">
                    {inquiries.length} Masuk
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {inquiries.filter((i) => i.status === 'baru').length} menunggu tindak lanjut
                  </p>
                </button>
              </div>

              {/* Reset Option */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Kembalikan Konten ke Data PDF Awal
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Mengembalikan seluruh teks, gambar slide, layanan, legalitas, dan 36 foto galeri sesuai dokumen Company Profile PDF asli.
                  </p>
                </div>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset ke Default PDF</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={handleResetToDefault}
                      disabled={saving}
                      className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Ya, Reset Sekarang
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SECTION 2: HERO CAROUSEL (4 IMAGES) */}
          {section === 'hero' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-extrabold text-slate-900">
                    Pengaturan Carousel Beranda (4 Gambar)
                  </h1>
                  <p className="text-xs text-slate-600 mt-1">
                    Atur 4 gambar beranda yang berganti otomatis setiap beberapa detik beserta judul dan deskripsinya.
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <label htmlFor="hero-interval" className="text-xs font-semibold text-slate-700">
                    Durasi Ganti (Detik):
                  </label>
                  <input
                    id="hero-interval"
                    type="number"
                    min={2}
                    max={30}
                    value={draft.heroIntervalSeconds}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        heroIntervalSeconds: Math.max(2, Math.min(30, Number(e.target.value) || 4)),
                      })
                    }
                    className="w-20 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {draft.heroSlides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/9] bg-slate-100 relative">
                      <SafeImage
                        src={slide.imageUrl}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                        fallbackLabel={slide.title}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openImagePicker(slide.imageUrl, (url) => {
                            const updated = [...draft.heroSlides];
                            updated[idx] = { ...slide, imageUrl: url };
                            setDraft({ ...draft, heroSlides: updated });
                          })
                        }
                        className="absolute bottom-3 right-3 px-3.5 py-2 rounded-lg bg-slate-950/80 hover:bg-slate-950 text-white text-xs font-semibold backdrop-blur-sm cursor-pointer"
                      >
                        Ganti Gambar Slide {idx + 1}
                      </button>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-blue-800">
                          SLIDE {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Kategori / Tag
                        </label>
                        <input
                          type="text"
                          value={slide.tag}
                          onChange={(e) => {
                            const updated = [...draft.heroSlides];
                            updated[idx] = { ...slide, tag: e.target.value };
                            setDraft({ ...draft, heroSlides: updated });
                          }}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Judul Utama Slide
                        </label>
                        <input
                          type="text"
                          value={slide.title}
                          onChange={(e) => {
                            const updated = [...draft.heroSlides];
                            updated[idx] = { ...slide, title: e.target.value };
                            setDraft({ ...draft, heroSlides: updated });
                          }}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Keterangan Lokasi / Status
                        </label>
                        <input
                          type="text"
                          value={slide.locationLabel}
                          onChange={(e) => {
                            const updated = [...draft.heroSlides];
                            updated[idx] = { ...slide, locationLabel: e.target.value };
                            setDraft({ ...draft, heroSlides: updated });
                          }}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Deskripsi Singkat
                        </label>
                        <textarea
                          rows={2}
                          value={slide.subtitle}
                          onChange={(e) => {
                            const updated = [...draft.heroSlides];
                            updated[idx] = { ...slide, subtitle: e.target.value };
                            setDraft({ ...draft, heroSlides: updated });
                          }}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 3: PROFIL, VISI & MISI */}
          {section === 'profile' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">Tentang Perusahaan</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Paragraf Pembuka (Lead)
                    </label>
                    <textarea
                      rows={3}
                      value={draft.about.leadParagraph}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          about: { ...draft.about, leadParagraph: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kutipan Komitmen (Callout)
                    </label>
                    <textarea
                      rows={3}
                      value={draft.about.callout}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          about: { ...draft.about, callout: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-700">
                    Paragraf Narasi Perusahaan
                  </label>
                  {draft.about.paragraphs.map((p, idx) => (
                    <textarea
                      key={idx}
                      rows={3}
                      value={p}
                      onChange={(e) => {
                        const updated = [...draft.about.paragraphs];
                        updated[idx] = e.target.value;
                        setDraft({
                          ...draft,
                          about: { ...draft.about, paragraphs: updated },
                        });
                      }}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Tabel Fakta Singkat Perusahaan
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {draft.about.stats.map((st, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          value={st.label}
                          onChange={(e) => {
                            const updated = [...draft.about.stats];
                            updated[idx] = { ...st, label: e.target.value };
                            setDraft({ ...draft, about: { ...draft.about, stats: updated } });
                          }}
                          className="w-1/2 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300"
                        />
                        <input
                          type="text"
                          value={st.value}
                          onChange={(e) => {
                            const updated = [...draft.about.stats];
                            updated[idx] = { ...st, value: e.target.value };
                            setDraft({ ...draft, about: { ...draft.about, stats: updated } });
                          }}
                          className="w-1/2 px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <div className="w-28 h-20 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                    <SafeImage
                      src={draft.about.imageUrl}
                      alt="Foto Tentang Perusahaan"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openImagePicker(draft.about.imageUrl, (url) =>
                        setDraft({ ...draft, about: { ...draft.about, imageUrl: url } })
                      )
                    }
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Ganti Foto Tentang Perusahaan
                  </button>
                </div>
              </div>

              {/* Visi & Misi */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">Visi &amp; Misi</h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pernyataan Visi Perusahaan
                  </label>
                  <textarea
                    rows={3}
                    value={draft.vision.quote}
                    onChange={(e) =>
                      setDraft({ ...draft, vision: { ...draft.vision, quote: e.target.value } })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700">
                      Pilar Misi Perusahaan ({draft.missions.length})
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const nextNum = String(draft.missions.length + 1).padStart(2, '0') + '.';
                        setDraft({
                          ...draft,
                          missions: [
                            ...draft.missions,
                            { id: `misi-${Date.now()}`, number: nextNum, text: '' },
                          ],
                        });
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Tambah Misi
                    </button>
                  </div>

                  {draft.missions.map((misi, idx) => (
                    <div key={misi.id} className="flex items-start gap-2">
                      <input
                        type="text"
                        value={misi.number}
                        onChange={(e) => {
                          const updated = [...draft.missions];
                          updated[idx] = { ...misi, number: e.target.value };
                          setDraft({ ...draft, missions: updated });
                        }}
                        className="w-16 px-2.5 py-2 text-xs font-mono font-bold rounded-lg border border-slate-300"
                      />
                      <textarea
                        rows={2}
                        value={misi.text}
                        onChange={(e) => {
                          const updated = [...draft.missions];
                          updated[idx] = { ...misi, text: e.target.value };
                          setDraft({ ...draft, missions: updated });
                        }}
                        className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            missions: draft.missions.filter((_, i) => i !== idx),
                          })
                        }
                        aria-label="Hapus misi"
                        className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nilai Perusahaan */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">Nilai-Nilai Perusahaan</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draft.values.items.map((val, idx) => (
                    <div key={val.id} className="p-4 rounded-xl border border-slate-200 space-y-2.5">
                      <input
                        type="text"
                        value={val.title}
                        onChange={(e) => {
                          const updated = [...draft.values.items];
                          updated[idx] = { ...val, title: e.target.value };
                          setDraft({ ...draft, values: { ...draft.values, items: updated } });
                        }}
                        className="w-full px-3 py-1.5 text-sm font-bold rounded-lg border border-slate-300"
                      />
                      <textarea
                        rows={3}
                        value={val.description}
                        onChange={(e) => {
                          const updated = [...draft.values.items];
                          updated[idx] = { ...val, description: e.target.value };
                          setDraft({ ...draft, values: { ...draft.values, items: updated } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300"
                      />
                      <input
                        type="text"
                        value={val.pillar}
                        onChange={(e) => {
                          const updated = [...draft.values.items];
                          updated[idx] = { ...val, pillar: e.target.value };
                          setDraft({ ...draft, values: { ...draft.values, items: updated } });
                        }}
                        className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: LAYANAN & KEUNGGULAN */}
          {section === 'services' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">Layanan Perusahaan</h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pengantar Layanan
                  </label>
                  <textarea
                    rows={2}
                    value={draft.services.intro}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        services: { ...draft.services, intro: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>

                <div className="space-y-5">
                  {draft.services.items.map((srv, idx) => (
                    <div
                      key={srv.id}
                      className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row gap-4 items-start">
                        <div className="w-full sm:w-44 aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0 relative">
                          <SafeImage
                            src={srv.imageUrl}
                            alt={srv.title}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              openImagePicker(srv.imageUrl, (url) => {
                                const updated = [...draft.services.items];
                                updated[idx] = { ...srv, imageUrl: url };
                                setDraft({
                                  ...draft,
                                  services: { ...draft.services, items: updated },
                                });
                              })
                            }
                            className="absolute bottom-2 right-2 px-2.5 py-1.5 rounded-md bg-slate-950/80 text-white text-[11px] font-semibold cursor-pointer"
                          >
                            Ganti Foto
                          </button>
                        </div>

                        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Kode Layanan
                            </label>
                            <input
                              type="text"
                              value={srv.code}
                              onChange={(e) => {
                                const updated = [...draft.services.items];
                                updated[idx] = { ...srv, code: e.target.value };
                                setDraft({
                                  ...draft,
                                  services: { ...draft.services, items: updated },
                                });
                              }}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Judul Layanan
                            </label>
                            <input
                              type="text"
                              value={srv.title}
                              onChange={(e) => {
                                const updated = [...draft.services.items];
                                updated[idx] = { ...srv, title: e.target.value };
                                setDraft({
                                  ...draft,
                                  services: { ...draft.services, items: updated },
                                });
                              }}
                              className="w-full px-3 py-2 text-sm font-bold rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Subjudul
                            </label>
                            <input
                              type="text"
                              value={srv.subtitle}
                              onChange={(e) => {
                                const updated = [...draft.services.items];
                                updated[idx] = { ...srv, subtitle: e.target.value };
                                setDraft({
                                  ...draft,
                                  services: { ...draft.services, items: updated },
                                });
                              }}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Deskripsi
                            </label>
                            <textarea
                              rows={2}
                              value={srv.description}
                              onChange={(e) => {
                                const updated = [...draft.services.items];
                                updated[idx] = { ...srv, description: e.target.value };
                                setDraft({
                                  ...draft,
                                  services: { ...draft.services, items: updated },
                                });
                              }}
                              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Cakupan Layanan (1 poin per baris)
                            </label>
                            <textarea
                              rows={3}
                              value={srv.scopes.join('\n')}
                              onChange={(e) => {
                                const updated = [...draft.services.items];
                                updated[idx] = {
                                  ...srv,
                                  scopes: e.target.value.split('\n').filter((line) => line.trim()),
                                };
                                setDraft({
                                  ...draft,
                                  services: { ...draft.services, items: updated },
                                });
                              }}
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kelebihan Kami */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Kelebihan Kami ({draft.advantages.items.length} Poin)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draft.advantages.items.map((adv, idx) => (
                    <div key={adv.id} className="p-4 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={adv.kicker}
                          onChange={(e) => {
                            const updated = [...draft.advantages.items];
                            updated[idx] = { ...adv, kicker: e.target.value };
                            setDraft({
                              ...draft,
                              advantages: { ...draft.advantages, items: updated },
                            });
                          }}
                          className="w-1/3 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300"
                        />
                        <input
                          type="text"
                          value={adv.title}
                          onChange={(e) => {
                            const updated = [...draft.advantages.items];
                            updated[idx] = { ...adv, title: e.target.value };
                            setDraft({
                              ...draft,
                              advantages: { ...draft.advantages, items: updated },
                            });
                          }}
                          className="w-2/3 px-2.5 py-1.5 text-xs font-bold rounded-lg border border-slate-300"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={adv.description}
                        onChange={(e) => {
                          const updated = [...draft.advantages.items];
                          updated[idx] = { ...adv, description: e.target.value };
                          setDraft({
                            ...draft,
                            advantages: { ...draft.advantages, items: updated },
                          });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4B: PORTOFOLIO PROYEK */}
          {section === 'portfolios' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-extrabold text-slate-900">
                    Kelola Portofolio Proyek ({(draft.portfolios ?? DEFAULT_SITE_CONTENT.portfolios ?? []).length})
                  </h1>
                  <p className="text-xs text-slate-600 mt-1">
                    Tambah atau edit studi kasus proyek logistik beserta beberapa foto dokumentasi yang tampil pada halaman Portofolio.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const current = draft.portfolios ?? DEFAULT_SITE_CONTENT.portfolios ?? [];
                    setDraft({
                      ...draft,
                      portfolios: [
                        {
                          id: `pf-${Date.now()}`,
                          code: `Proyek ${String(current.length + 1).padStart(2, '0')} · Proyek Baru`,
                          sector: 'Industri & Konstruksi',
                          title: 'Nama Proyek Baru',
                          route: 'Asal – Tujuan',
                          fleet: 'Armada Lowbed / LCT',
                          summary: 'Ringkasan pelaksanaan proyek.',
                          deliverables: ['Perencanaan rute dan izin operasional', 'Pengawalan hingga BAST'],
                          imageUrl: '/images/artalog/gal_28.jpg',
                          imageUrls: ['/images/artalog/gal_28.jpg'],
                        },
                        ...current,
                      ],
                    });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Portofolio</span>
                </button>
              </div>

              <div className="space-y-5">
                {(draft.portfolios ?? DEFAULT_SITE_CONTENT.portfolios ?? []).map((pf, idx) => {
                  const list = draft.portfolios ?? DEFAULT_SITE_CONTENT.portfolios ?? [];
                  const images =
                    Array.isArray(pf.imageUrls) && pf.imageUrls.length > 0
                      ? pf.imageUrls
                      : [pf.imageUrl];

                  return (
                    <div
                      key={pf.id}
                      className="p-5 rounded-xl bg-white border border-slate-200 space-y-5"
                    >
                      {/* Multi-Photo Manager */}
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                            Galeri Foto Proyek ({images.length} Foto)
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              openImagePicker(images[0] || '/images/artalog/gal_28.jpg', (url) => {
                                const nextImages = [...images, url];
                                const updated = [...list];
                                updated[idx] = {
                                  ...pf,
                                  imageUrl: nextImages[0] || url,
                                  imageUrls: nextImages,
                                };
                                setDraft({ ...draft, portfolios: updated });
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-semibold border border-blue-200 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah Foto</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          {images.map((imgUrl, photoIdx) => (
                            <div
                              key={`${pf.id}-photo-${photoIdx}`}
                              className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col"
                            >
                              <div className="relative aspect-[16/10] bg-slate-100">
                                <SafeImage
                                  src={imgUrl}
                                  alt={`${pf.title} foto ${photoIdx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                                {photoIdx === 0 && (
                                  <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-blue-900 text-white text-[10px] font-semibold">
                                    Utama
                                  </span>
                                )}
                              </div>
                              <div className="p-1.5 flex items-center justify-between gap-1 bg-white border-t border-slate-200">
                                <button
                                  type="button"
                                  onClick={() =>
                                    openImagePicker(imgUrl, (newUrl) => {
                                      const nextImages = [...images];
                                      nextImages[photoIdx] = newUrl;
                                      const updated = [...list];
                                      updated[idx] = {
                                        ...pf,
                                        imageUrl: nextImages[0],
                                        imageUrls: nextImages,
                                      };
                                      setDraft({ ...draft, portfolios: updated });
                                    })
                                  }
                                  className="flex-1 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold cursor-pointer"
                                >
                                  Ganti
                                </button>
                                {images.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const nextImages = images.filter((_, i) => i !== photoIdx);
                                      const updated = [...list];
                                      updated[idx] = {
                                        ...pf,
                                        imageUrl: nextImages[0] || '/images/artalog/gal_28.jpg',
                                        imageUrls: nextImages,
                                      };
                                      setDraft({ ...draft, portfolios: updated });
                                    }}
                                    aria-label="Hapus foto portofolio"
                                    className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Portfolio Fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                        <input
                          type="text"
                          value={pf.code}
                          onChange={(e) => {
                            const updated = [...list];
                            updated[idx] = { ...pf, code: e.target.value };
                            setDraft({ ...draft, portfolios: updated });
                          }}
                          placeholder="Kode Proyek"
                          className="px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={pf.sector}
                            onChange={(e) => {
                              const updated = [...list];
                              updated[idx] = { ...pf, sector: e.target.value };
                              setDraft({ ...draft, portfolios: updated });
                            }}
                            placeholder="Sektor"
                            className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                portfolios: list.filter((_, i) => i !== idx),
                              })
                            }
                            aria-label="Hapus portofolio"
                            className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <input
                          type="text"
                          value={pf.title}
                          onChange={(e) => {
                            const updated = [...list];
                            updated[idx] = { ...pf, title: e.target.value };
                            setDraft({ ...draft, portfolios: updated });
                          }}
                          placeholder="Judul Proyek"
                          className="sm:col-span-2 px-3 py-2 text-sm font-bold rounded-lg border border-slate-300"
                        />

                        <input
                          type="text"
                          value={pf.route}
                          onChange={(e) => {
                            const updated = [...list];
                            updated[idx] = { ...pf, route: e.target.value };
                            setDraft({ ...draft, portfolios: updated });
                          }}
                          placeholder="Rute Operasi"
                          className="px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />

                        <input
                          type="text"
                          value={pf.fleet}
                          onChange={(e) => {
                            const updated = [...list];
                            updated[idx] = { ...pf, fleet: e.target.value };
                            setDraft({ ...draft, portfolios: updated });
                          }}
                          placeholder="Armada yang Digunakan"
                          className="px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />

                        <textarea
                          rows={2}
                          value={pf.summary}
                          onChange={(e) => {
                            const updated = [...list];
                            updated[idx] = { ...pf, summary: e.target.value };
                            setDraft({ ...draft, portfolios: updated });
                          }}
                          placeholder="Ringkasan Proyek"
                          className="sm:col-span-2 px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />

                        <textarea
                          rows={2}
                          value={pf.deliverables.join('\n')}
                          onChange={(e) => {
                            const updated = [...list];
                            updated[idx] = {
                              ...pf,
                              deliverables: e.target.value.split('\n').filter((x) => x.trim()),
                            };
                            setDraft({ ...draft, portfolios: updated });
                          }}
                          placeholder="Ruang lingkup (1 per baris)"
                          className="sm:col-span-2 px-3 py-2 text-xs rounded-lg border border-slate-300"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECTION 5: LEGALITAS & KONTAK */}
          {section === 'legal-contact' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Identitas &amp; Kontak Perusahaan
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Perusahaan
                    </label>
                    <input
                      type="text"
                      value={draft.contact.companyName}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, companyName: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={draft.contact.tagline}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, tagline: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Telepon / WhatsApp
                    </label>
                    <input
                      type="text"
                      value={draft.contact.phone}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, phone: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Resmi (1 per baris)
                    </label>
                    <textarea
                      rows={3}
                      value={draft.contact.emails.join('\n')}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            emails: e.target.value.split('\n').filter((x) => x.trim()),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Alamat Head Office
                    </label>
                    <textarea
                      rows={2}
                      value={draft.contact.headOfficeAddress}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, headOfficeAddress: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Data Legalitas (NIB, KBLI &amp; NPWP)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nomor NIB
                    </label>
                    <input
                      type="text"
                      value={draft.legal.nibNumber}
                      onChange={(e) =>
                        setDraft({ ...draft, legal: { ...draft.legal, nibNumber: e.target.value } })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kode KBLI
                    </label>
                    <input
                      type="text"
                      value={draft.legal.kbliCode}
                      onChange={(e) =>
                        setDraft({ ...draft, legal: { ...draft.legal, kbliCode: e.target.value } })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      NPWP (15 Digit)
                    </label>
                    <input
                      type="text"
                      value={draft.legal.npwp15}
                      onChange={(e) =>
                        setDraft({ ...draft, legal: { ...draft.legal, npwp15: e.target.value } })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      NPWP16 (16 Digit)
                    </label>
                    <input
                      type="text"
                      value={draft.legal.npwp16}
                      onChange={(e) =>
                        setDraft({ ...draft, legal: { ...draft.legal, npwp16: e.target.value } })
                      }
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kantor Pelayanan Pajak
                    </label>
                    <input
                      type="text"
                      value={draft.legal.taxOffice}
                      onChange={(e) =>
                        setDraft({ ...draft, legal: { ...draft.legal, taxOffice: e.target.value } })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tanggal Terbit NIB
                    </label>
                    <input
                      type="text"
                      value={draft.legal.nibIssueDate}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          legal: { ...draft.legal, nibIssueDate: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 6: KELOLA GALERI */}
          {section === 'gallery' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-extrabold text-slate-900">
                    Kelola Galeri Operasional ({draft.gallery.length} Foto)
                  </h1>
                  <p className="text-xs text-slate-600 mt-1">
                    Tambah foto proyek baru, ubah deskripsi, atau ganti gambar armada langsung dari sini.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const nextNum = String(draft.gallery.length + 1).padStart(2, '0');
                    setDraft({
                      ...draft,
                      gallery: [
                        {
                          id: `gal-${Date.now()}`,
                          number: nextNum,
                          category: 'darat',
                          tag: 'Dokumentasi Baru',
                          title: 'Kegiatan Proyek Terbaru',
                          description: 'Deskripsi singkat operasional proyek.',
                          imageUrl: '/images/artalog/gal_01.jpg',
                        },
                        ...draft.gallery,
                      ],
                    });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Foto Galeri</span>
                </button>
              </div>

              {/* Filter & Search */}
              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={galFilter}
                  onChange={(e) => setGalFilter(e.target.value as 'all' | GalleryCategory)}
                  className="px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white"
                >
                  <option value="all">Semua Kategori ({draft.gallery.length})</option>
                  <option value="darat">Armada Truk &amp; Darat</option>
                  <option value="laut">Armada Kapal &amp; LCT</option>
                  <option value="bongkar-muat">Bongkar Muat &amp; Lifting</option>
                  <option value="rekayasa">Rekayasa Rute &amp; Site</option>
                </select>

                <input
                  type="search"
                  value={galSearch}
                  onChange={(e) => setGalSearch(e.target.value)}
                  placeholder="Cari judul atau kode foto..."
                  className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {draft.gallery
                  .map((item, actualIndex) => ({ item, actualIndex }))
                  .filter(({ item }) => {
                    const matchCat = galFilter === 'all' || item.category === galFilter;
                    const q = galSearch.trim().toLowerCase();
                    const matchQ =
                      !q ||
                      item.title.toLowerCase().includes(q) ||
                      item.tag.toLowerCase().includes(q) ||
                      item.number.includes(q);
                    return matchCat && matchQ;
                  })
                  .map(({ item, actualIndex }) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-white border border-slate-200 flex gap-4"
                    >
                      <div className="w-32 shrink-0 space-y-2">
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                          <SafeImage
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            openImagePicker(item.imageUrl, (url) => {
                              const updated = [...draft.gallery];
                              updated[actualIndex] = { ...item, imageUrl: url };
                              setDraft({ ...draft, gallery: updated });
                            })
                          }
                          className="w-full py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold cursor-pointer"
                        >
                          Ganti Foto
                        </button>
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item.number}
                            onChange={(e) => {
                              const updated = [...draft.gallery];
                              updated[actualIndex] = { ...item, number: e.target.value };
                              setDraft({ ...draft, gallery: updated });
                            }}
                            className="w-12 px-2 py-1 text-xs font-mono font-bold rounded border border-slate-300"
                          />
                          <select
                            value={item.category}
                            onChange={(e) => {
                              const updated = [...draft.gallery];
                              updated[actualIndex] = {
                                ...item,
                                category: e.target.value as GalleryCategory,
                              };
                              setDraft({ ...draft, gallery: updated });
                            }}
                            className="flex-1 px-2 py-1 text-xs rounded border border-slate-300"
                          >
                            <option value="darat">Armada Darat</option>
                            <option value="laut">Armada Laut</option>
                            <option value="bongkar-muat">Bongkar Muat</option>
                            <option value="rekayasa">Rekayasa &amp; Site</option>
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                gallery: draft.gallery.filter((_, i) => i !== actualIndex),
                              })
                            }
                            aria-label="Hapus foto galeri"
                            className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <input
                          type="text"
                          value={item.tag}
                          onChange={(e) => {
                            const updated = [...draft.gallery];
                            updated[actualIndex] = { ...item, tag: e.target.value };
                            setDraft({ ...draft, gallery: updated });
                          }}
                          placeholder="Tag / Subjudul"
                          className="w-full px-2.5 py-1 text-xs font-semibold text-blue-900 rounded border border-slate-300"
                        />

                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => {
                            const updated = [...draft.gallery];
                            updated[actualIndex] = { ...item, title: e.target.value };
                            setDraft({ ...draft, gallery: updated });
                          }}
                          placeholder="Judul Foto"
                          className="w-full px-2.5 py-1.5 text-xs font-bold rounded border border-slate-300"
                        />

                        <textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) => {
                            const updated = [...draft.gallery];
                            updated[actualIndex] = { ...item, description: e.target.value };
                            setDraft({ ...draft, gallery: updated });
                          }}
                          className="w-full px-2.5 py-1 text-xs rounded border border-slate-300"
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* SECTION 7: INQUIRIES */}
          {section === 'inquiries' && (
            <div className="space-y-4">
              <div className="p-6 rounded-xl bg-white border border-slate-200">
                <h1 className="text-xl font-extrabold text-slate-900">
                  Daftar Permintaan Penawaran &amp; Kontak
                </h1>
                <p className="text-xs text-slate-600 mt-1">
                  Pesan yang dikirim calon klien melalui formulir Hubungi Kami di halaman utama.
                </p>
              </div>

              {loadingInq ? (
                <div className="p-8 rounded-xl bg-white border border-slate-200 text-center text-sm text-slate-500">
                  Memuat daftar pesan...
                </div>
              ) : inquiries.length === 0 ? (
                <div className="p-10 rounded-xl bg-white border border-slate-200 text-center">
                  <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-800">
                    Belum ada permintaan penawaran masuk.
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Permintaan yang dikirim dari formulir kontak website akan tampil di sini.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-bold text-slate-900 text-sm">{inq.name}</span>
                          {inq.company && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-slate-700">{inq.company}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {new Date(inq.createdAt).toLocaleString('id-ID')}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-blue-800">{inq.serviceType}</p>
                        <p className="text-sm text-slate-700 leading-relaxed">{inq.message}</p>
                        <p className="text-xs text-slate-500 font-mono tabular-nums">
                          {inq.email} · {inq.phone}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            updateInquiryStatus(inq.id, e.target.value as InquiryItem['status'])
                          }
                          aria-label="Ubah status permintaan"
                          className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-slate-50"
                        >
                          <option value="baru">Baru</option>
                          <option value="diproses">Diproses</option>
                          <option value="selesai">Selesai</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteInquiry(inq.id)}
                          aria-label="Hapus pesan"
                          className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <ImagePickerModal
        open={pickerState.open}
        currentUrl={pickerState.currentUrl}
        token={token}
        onClose={() => setPickerState((s) => ({ ...s, open: false }))}
        onSelect={pickerState.onApply}
      />
    </div>
  );
}
