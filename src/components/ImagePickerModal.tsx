import { useState, type ChangeEvent } from 'react';
import { Check, Image as ImageIcon, Link2, Search, Upload, X } from 'lucide-react';
import { PDF_IMAGE_LIBRARY } from '../data/defaultContent.ts';
import { SafeImage, sanitizeImageSrc } from './SafeImage.tsx';

interface ImagePickerModalProps {
  open: boolean;
  currentUrl: string;
  token: string;
  onClose: () => void;
  onSelect: (newUrl: string) => void;
}

export function ImagePickerModal({
  open,
  currentUrl,
  token,
  onClose,
  onSelect,
}: ImagePickerModalProps) {
  const [tab, setTab] = useState<'library' | 'upload' | 'url'>('library');
  const [search, setSearch] = useState('');
  const [customUrl, setCustomUrl] = useState(currentUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const filteredLibrary = PDF_IMAGE_LIBRARY.filter(
    (item) =>
      item.label.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');

    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Format file harus JPG, PNG, atau WEBP.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran file maksimal 5 MB.');
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            filename: file.name,
            mimeType: file.type,
            base64Data: reader.result,
          }),
        });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) {
          setError(data.error || 'Gagal mengunggah gambar.');
        } else {
          onSelect(data.url);
          onClose();
        }
      } catch {
        setError('Terjadi kendala saat mengunggah gambar.');
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    const clean = sanitizeImageSrc(customUrl);
    if (!clean) {
      setError('URL tidak valid. Gunakan URL http/https atau path lokal /images/...');
      return;
    }
    onSelect(clean);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Pilih atau unggah gambar"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h3 className="text-base font-bold text-slate-900">Pilih atau Unggah Gambar</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pemilih gambar"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-6 pt-4 border-b border-slate-200 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('library')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === 'library'
                ? 'border-blue-800 text-blue-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Pustaka Foto PDF ({PDF_IMAGE_LIBRARY.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('upload')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === 'upload'
                ? 'border-blue-800 text-blue-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Unggah Foto Baru</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('url');
              setCustomUrl(currentUrl);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === 'url'
                ? 'border-blue-800 text-blue-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Link2 className="w-4 h-4" />
            <span>Masukkan URL</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-800">
              {error}
            </div>
          )}

          {tab === 'library' && (
            <div className="space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari foto dari PDF ARTALOG (misal: LCT, Lowbed, Crane, NPWP)..."
                  className="w-full pl-10 pr-4 py-2.5 min-h-[42px] text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredLibrary.map((item) => {
                  const selected = currentUrl === item.url;
                  return (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() => {
                        onSelect(item.url);
                        onClose();
                      }}
                      className={`group text-left rounded-xl border overflow-hidden transition-colors cursor-pointer ${
                        selected
                          ? 'border-blue-700 ring-2 ring-blue-700/30 bg-blue-50'
                          : 'border-slate-200 hover:border-blue-500 bg-white'
                      }`}
                    >
                      <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                        <SafeImage
                          src={item.url}
                          alt={item.label}
                          className="w-full h-full object-cover"
                          fallbackLabel={item.label}
                        />
                        {selected && (
                          <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-blue-800 text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <div className="p-2.5">
                        <p className="text-[10px] font-semibold text-blue-800 uppercase">
                          {item.category}
                        </p>
                        <p className="text-xs font-medium text-slate-800 line-clamp-2 mt-0.5">
                          {item.label}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'upload' && (
            <div className="py-8 text-center border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 p-6">
              <Upload className="w-8 h-8 text-blue-700 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-900">
                Unggah Foto dari Perangkat Anda
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Mendukung JPG, PNG, atau WEBP dengan ukuran maksimal 5 MB.
              </p>
              <label className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer">
                <span>{uploading ? 'Mengunggah...' : 'Pilih File Gambar'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  disabled={uploading}
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>
          )}

          {tab === 'url' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  URL Gambar (HTTPS atau Path Lokal)
                </label>
                <input
                  type="text"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="/images/artalog/gal_01.jpg atau https://..."
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
                >
                  Gunakan URL Ini
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
