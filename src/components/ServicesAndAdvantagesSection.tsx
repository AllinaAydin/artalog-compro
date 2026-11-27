import { CheckCircle2 } from 'lucide-react';
import type { SiteContent } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface ServicesAndAdvantagesSectionProps {
  content: SiteContent;
  page: 'layanan' | 'kelebihan';
}

export function ServicesAndAdvantagesSection({ content, page }: ServicesAndAdvantagesSectionProps) {
  const { services, advantages } = content;

  if (page === 'layanan') {
    return (
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b border-blue-900/15">
            <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
              Solusi Transportasi &amp; Logistik
            </p>
            <h1
              className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Layanan Perusahaan
            </h1>
          </div>

          <p className="mt-6 max-w-4xl text-base text-slate-600 leading-relaxed">
            {services.intro}
          </p>

          <div className="mt-10 space-y-8">
            {services.items.map((service, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={service.id}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-blue-800 uppercase">
                        {service.code}
                      </p>
                      <h2 className="mt-2 text-2xl font-extrabold text-slate-900 tracking-tight">
                        {service.title}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-blue-800">{service.subtitle}</p>
                      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-200">
                      <p className="text-xs font-bold tracking-wider uppercase text-slate-500 mb-3">
                        Cakupan Layanan
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.scopes.map((scope, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2 text-sm text-slate-700">
                            <CheckCircle2
                              className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{scope}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 min-h-[260px] lg:min-h-full bg-slate-100 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <SafeImage
                      src={service.imageUrl}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      fallbackLabel={service.title}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl bg-gradient-to-br from-[#0F286E] via-[#173994] to-[#1E40AF] text-white p-6 sm:p-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-200">
              Solusi Terintegrasi
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              {services.integratedTitle}
            </h2>
            <p className="mt-4 max-w-4xl text-sm sm:text-base text-blue-100 leading-relaxed">
              {services.integratedDescription}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {services.items.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="rounded-xl border border-white/20 bg-white/5 p-5"
                >
                  <p className="font-mono text-xs font-semibold tracking-wider text-blue-200 uppercase tabular-nums">
                    {String(idx + 1).padStart(2, '0')} ·{' '}
                    {idx === 0 ? 'Darat' : idx === 1 ? 'Laut' : 'Pelabuhan'}
                  </p>
                  <p className="mt-1.5 text-base font-bold text-white">{srv.categoryLabel}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-blue-900/15">
          <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
            Tentang · Mengapa Memilih ARTALOG
          </p>
          <h1
            className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Kelebihan Perusahaan
          </h1>
        </div>

        <p className="mt-6 max-w-4xl text-base text-slate-600 leading-relaxed">
          {advantages.intro}
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {advantages.items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 hover:bg-white transition-colors duration-150"
            >
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-800">
                <span className="font-mono tabular-nums">{item.number}</span>
                <span aria-hidden="true">·</span>
                <span>{item.kicker}</span>
              </div>
              <h2 className="mt-2.5 text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#0F286E] to-[#1E40AF] text-white px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium text-blue-50 max-w-3xl">
            {advantages.summaryBanner}
          </p>
          <span className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-blue-200 whitespace-nowrap shrink-0 tabular-nums">
            {String(advantages.items.length).padStart(2, '0')} Keunggulan Utama
          </span>
        </div>
      </div>
    </section>
  );
}
