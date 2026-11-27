import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import type { ContactInfo } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface ContactAndFooterProps {
  contact: ContactInfo;
}

export function ContactAndFooter({ contact }: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Transportasi Darat (Trucking & Lowbed ODC)');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitted(false);

    if (name.trim().length < 2) {
      setError('Mohon isi nama lengkap Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Mohon masukkan nomor telepon atau WhatsApp aktif.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Mohon jelaskan kebutuhan pengiriman atau rute proyek Anda.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, company, email, phone, serviceType, message }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Gagal mengirim permintaan penawaran.');
      } else {
        setSubmitted(true);
        setName('');
        setCompany('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setError('Terjadi kendala jaringan. Silakan coba beberapa saat lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-blue-900/15">
          <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
            Hubungi Kami
          </p>
          <h1
            className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Konsultasi &amp; Permintaan Penawaran Proyek
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0F286E] via-[#173994] to-[#1E40AF] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-block bg-white rounded-xl px-4 py-2.5">
                <SafeImage
                  src={contact.logoUrl}
                  alt={`Logo ${contact.companyName}`}
                  className="h-10 w-auto object-contain"
                  fallbackLabel={contact.brandShort}
                />
              </div>
              <h2 className="mt-6 text-xl font-extrabold tracking-tight text-white">
                {contact.companyName}
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-widest uppercase text-blue-200">
                {contact.tagline}
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
                      Head Office
                    </p>
                    <p className="mt-1 text-sm text-white leading-relaxed">
                      {contact.headOfficeAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
                      Telepon / WhatsApp
                    </p>
                    <a
                      href={`tel:${contact.phone}`}
                      className="mt-1 inline-block text-sm font-mono font-semibold text-white hover:underline tabular-nums"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
                      Email Resmi
                    </p>
                    <div className="mt-1 space-y-1">
                      {contact.emails.map((item) => (
                        <a
                          key={item}
                          href={`mailto:${item}`}
                          className="block text-sm text-white hover:underline"
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-xs text-blue-100 leading-relaxed">
                Melayani pengangkutan barang Oversize Load &amp; Over Dimensional Cargo (ODC) jalur darat dan laut di seluruh wilayah Indonesia.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Kirim Detail Kebutuhan Pengiriman</h2>
            <p className="mt-1 text-sm text-slate-600">
              Tim operasional kami akan meninjau spesifikasi muatan, rute, dan kebutuhan armada Anda.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold">Permintaan penawaran berhasil terkirim.</p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Pesan Anda telah tercatat dan akan segera ditindaklanjuti oleh tim ARTALOG.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-800"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Nama Lengkap *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label htmlFor="inq-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Nama Perusahaan
                  </label>
                  <input
                    id="inq-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="PT / Instansi Anda"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.co.id"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Telepon / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Jenis Layanan
                </label>
                <select
                  id="inq-service"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  <option value="Transportasi Darat (Trucking & Lowbed ODC)">
                    Transportasi Darat (Trucking &amp; Lowbed ODC)
                  </option>
                  <option value="Transportasi Laut (LCT & Tug-Barge)">
                    Transportasi Laut (LCT &amp; Tug-Barge)
                  </option>
                  <option value="Bongkar Muat Pelabuhan (Stevedoring / PBM)">
                    Bongkar Muat Pelabuhan (Stevedoring / PBM)
                  </option>
                  <option value="Project Logistik Terintegrasi (End-to-End)">
                    Project Logistik Terintegrasi (End-to-End)
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Rute, Dimensi &amp; Estimasi Jadwal Muatan *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Jelaskan jenis muatan, dimensi/tonase perkiraan, pelabuhan/lokasi asal dan tujuan..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Mengirim...' : 'Kirim Permintaan Penawaran'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
