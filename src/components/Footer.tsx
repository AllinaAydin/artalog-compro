import { Mail, MapPin, Phone } from 'lucide-react';
import type { ContactInfo, PageId } from '../types/content.ts';

interface FooterProps {
  contact: ContactInfo;
  onNavigate: (page: PageId) => void;
  onOpenAdmin: () => void;
}

export function Footer({ contact, onNavigate, onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Kolom 1: Identitas Perusahaan */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="text-base font-extrabold tracking-tight text-white">
              {contact.brandShort} · {contact.companyName}
            </p>
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-300">
              {contact.tagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              {contact.specialtyBadge}. Melayani pengangkutan barang berat, kargo ODC, seafreight LCT &amp; tongkang, serta bongkar muat pelabuhan di seluruh Indonesia.
            </p>
          </div>

          {/* Kolom 2: Telepon & Alamat Perusahaan */}
          <div className="md:col-span-5 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-slate-200">
              Kantor &amp; Kontak Resmi
            </p>
            <div className="flex items-start gap-2.5 text-slate-400">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">{contact.headOfficeAddress}</p>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
              <a
                href={`tel:${contact.phone}`}
                className="font-mono font-semibold tabular-nums hover:text-white transition-colors"
              >
                {contact.phone}
              </a>
            </div>
            {contact.emails[0] && (
              <div className="flex items-center gap-2.5 text-slate-400">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contact.emails[0]}`}
                  className="hover:text-white transition-colors"
                >
                  {contact.emails[0]}
                </a>
              </div>
            )}
          </div>

          {/* Kolom 3: Tautan Halaman */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-slate-200">Navigasi</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-slate-400">
              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tentang-perusahaan')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Tentang
              </button>
              <button
                type="button"
                onClick={() => onNavigate('layanan')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Layanan
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portofolio')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Portofolio
              </button>
              <button
                type="button"
                onClick={() => onNavigate('galeri')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Galeri
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Kontak
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-left hover:text-white transition-colors cursor-pointer col-span-2"
              >
                Portal Admin
              </button>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {contact.companyName}. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-slate-500">
            Established {contact.establishedYear} · {contact.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
