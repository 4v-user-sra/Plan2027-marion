import { learningsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

export function LearningsSection() {
  const { worked, didNotWork, bottleneck } = learningsSectionData;

  return (
    <section
      id="aprendizados-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {learningsSectionData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {learningsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {learningsSectionData.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
          {/* Card 1: O que funcionou */}
          <FadeIn
            delay={0.05}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 flex flex-col"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-5">
              <CheckCircle2 className="w-4 h-4 text-brand-gold" />
              <span>O que funcionou</span>
            </div>

            <ul className="space-y-5">
              {worked.map((item) => (
                <li
                  key={item.title}
                  className="pt-4 border-t border-brand-gold/15 first:pt-0 first:border-t-0"
                >
                  <h3 className="text-lg font-heading font-bold text-brand-gold-light mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-ivory/85 leading-relaxed">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Card 2: O que não funcionou */}
          <FadeIn
            delay={0.11}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 flex flex-col"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-ivory/70 mb-5">
              <XCircle className="w-4 h-4 text-brand-ivory/70" />
              <span>O que não funcionou</span>
            </div>

            <ul className="space-y-5">
              {didNotWork.map((item) => (
                <li
                  key={item.title}
                  className="pt-4 border-t border-brand-gold/15 first:pt-0 first:border-t-0"
                >
                  <h3 className="text-lg font-heading font-bold text-brand-ivory mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-ivory/75 leading-relaxed">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        {/* Gargalo principal */}
        <div className="grid grid-cols-1 gap-6 md:gap-8">
          <FadeIn
            delay={0.28}
            className="bg-brand-black/92 border border-brand-gold/35 rounded-[14px] p-6 md:p-7"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2.5">
              <AlertTriangle className="w-4 h-4 text-brand-gold" />
              <span>Gargalo Principal</span>
            </div>
            <p className="text-sm md:text-base font-medium text-brand-gold-light leading-relaxed">
              {bottleneck}
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
