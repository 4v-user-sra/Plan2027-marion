import { projectOverviewData } from '../data';
import { FadeIn } from './FadeIn';
import { FileText, Calendar } from 'lucide-react';

export function ProjectOverview() {
  const { projectInfo, timeline } = projectOverviewData;

  return (
    <section
      id="ficha-projeto"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {projectOverviewData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {projectOverviewData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {projectOverviewData.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          {/* Ficha do Projeto */}
          <FadeIn
            delay={0.05}
            className="lg:col-span-5 bg-brand-surface/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-5">
                <FileText className="w-4 h-4 text-brand-gold" />
                <span>Ficha do Projeto</span>
              </div>

              <dl className="space-y-4">
                {projectInfo.map((item) => (
                  <div
                    key={item.label}
                    className="pt-3.5 border-t border-brand-gold/15 first:pt-0 first:border-t-0"
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 mb-1">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-brand-ivory/90 leading-relaxed">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeIn>

          {/* Linha do Tempo 2026 */}
          <FadeIn
            delay={0.1}
            className="lg:col-span-7 bg-brand-surface/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-6">
              <Calendar className="w-4 h-4 text-brand-gold" />
              <span>Linha do Tempo · Março a Novembro/2026</span>
            </div>

            <div className="space-y-3.5">
              {timeline.map((step) => (
                <div
                  key={step.month}
                  className="flex items-start gap-4 pt-3.5 border-t border-brand-gold/15 first:pt-0 first:border-t-0"
                >
                  <span className="shrink-0 w-12 text-xs font-mono font-bold uppercase tracking-wider text-brand-gold-light bg-brand-black/80 border border-brand-gold/25 rounded-[6px] py-1 text-center">
                    {step.month}
                  </span>
                  <div className="text-sm leading-relaxed">
                    <span className="font-heading font-bold text-brand-ivory">
                      {step.title}:
                    </span>{' '}
                    <span className="text-brand-ivory/80">{step.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
