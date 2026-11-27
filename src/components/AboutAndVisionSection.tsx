import { Compass, ShieldCheck, Briefcase, Clock, HeartHandshake } from 'lucide-react';
import type { SiteContent } from '../types/content.ts';
import { SafeImage } from './SafeImage.tsx';

interface AboutAndVisionSectionProps {
  content: SiteContent;
  page: 'tentang-perusahaan' | 'visi-misi' | 'nilai-perusahaan';
}

const VALUE_ICONS = [ShieldCheck, Briefcase, Clock, HeartHandshake];

export function AboutAndVisionSection({ content, page }: AboutAndVisionSectionProps) {
  const { about, vision, missions, values } = content;

  if (page === 'tentang-perusahaan') {
    return (
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b border-blue-900/15">
            <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
              Tentang · Company Profile
            </p>
            <h1
              className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {about.heading}
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <p className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
                  {about.leadParagraph}
                </p>
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base text-slate-600 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {about.callout}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
                <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-950">{content.contact.brandShort}</span>
                  <span className="text-xs font-medium text-slate-500">
                    {content.contact.tagline}
                  </span>
                </div>
                <dl className="divide-y divide-slate-200">
                  {about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 bg-white"
                    >
                      <dt className="text-sm text-slate-600">{stat.label}</dt>
                      <dd className="text-sm font-bold text-blue-900 text-right tabular-nums">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={about.imageUrl}
                  alt="Operasional pengangkutan barang Oversize Load ARTALOG"
                  className="w-full h-full object-cover"
                  fallbackLabel="Armada Transportasi Darat ODC"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (page === 'visi-misi') {
    return (
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b border-blue-900/15">
            <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
              Tentang · Komitmen Operasional
            </p>
            <h1
              className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Visi &amp; Misi Perusahaan
            </h1>
          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#0F286E] via-[#173994] to-[#1E40AF] text-white p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                <Compass className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-blue-200">
                  Visi Perusahaan
                </p>
                <blockquote
                  className="mt-3 text-xl sm:text-2xl font-bold leading-snug text-white"
                  style={{ textWrap: 'balance' }}
                >
                  “{vision.quote}”
                </blockquote>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-200">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Misi Perusahaan</h2>
              <span className="text-xs font-semibold tracking-wider text-blue-900 uppercase tabular-nums">
                {String(missions.length).padStart(2, '0')} Pilar Komitmen Operasional
              </span>
            </div>

            <ol className="divide-y divide-slate-200">
              {missions.map((misi) => (
                <li key={misi.id} className="py-4 sm:py-5 flex items-start gap-4 sm:gap-6">
                  <span className="font-mono text-sm sm:text-base font-bold text-blue-800 tabular-nums shrink-0 pt-0.5">
                    {misi.number}
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{misi.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {vision.supportingImages.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {vision.supportingImages.map((img, idx) => (
                <figure
                  key={idx}
                  className="rounded-xl overflow-hidden border border-slate-200 bg-white"
                >
                  <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={img.url}
                      alt={img.caption}
                      className="w-full h-full object-cover"
                      fallbackLabel={img.caption}
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-medium text-slate-600 border-t border-slate-200">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-blue-900/15">
          <p className="text-xs font-semibold tracking-wider text-blue-900 uppercase">
            Tentang · Budaya &amp; Etos Kerja
          </p>
          <h1
            className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Nilai-Nilai Perusahaan
          </h1>
        </div>

        <p className="mt-6 max-w-4xl text-base text-slate-600 leading-relaxed">{values.intro}</p>

        <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#0F286E] via-[#16368D] to-[#1E40AF] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.items.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div
                  key={val.id}
                  className="rounded-xl border border-white/20 bg-white/5 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-10 h-10 rounded-lg border border-white/25 bg-white/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-blue-200 tabular-nums">
                        {val.number}
                      </span>
                    </div>
                    <h2 className="mt-5 text-xl font-bold text-white">{val.title}</h2>
                    <p className="mt-3 text-sm sm:text-base text-blue-100 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/15">
                    <p className="text-xs font-semibold tracking-wider uppercase text-blue-200">
                      {val.pillar}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
