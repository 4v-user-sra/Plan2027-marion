import { winsSectionData } from '../data';
import { FadeIn } from './FadeIn';

export function WinsSection() {
  const { creatives } = winsSectionData;

  return (
    <section
      id="vitorias-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {winsSectionData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {winsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {winsSectionData.subtitle}
          </p>
        </FadeIn>

        {/* Winning creatives & strategies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {creatives.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={0.05 + idx * 0.06}
              className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                  {item.badge}
                </div>

                <div className="mb-5 pb-4 border-b border-brand-gold/15">
                  <div className="text-2xl font-heading font-bold text-brand-gold-light tabular-nums">
                    {item.visualStat}
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-brand-ivory mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-ivory/75 leading-relaxed mb-5">
                  {item.offerTested}
                </p>

                {item.imageSrc && (
                  <div className="mb-6 rounded-[10px] border border-brand-gold/20 bg-brand-black/90 p-2 h-72 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.title}
                      loading="lazy"
                      className="max-h-full max-w-full w-auto h-auto object-contain rounded-[6px]"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-4 border-t border-brand-gold/15">
                {item.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-baseline justify-between gap-3 text-sm"
                  >
                    <span className="text-xs text-brand-ivory/70 shrink-0">{metric.label}</span>
                    <span className="font-heading font-bold tabular-nums text-right text-brand-gold-light">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
