import { goals2027Data } from '../data';
import { FadeIn } from './FadeIn';
import {
  Target,
  Lightbulb,
  UserCheck,
  Vault,
  CalendarClock,
  Clock,
  PartyPopper,
  Video,
  Handshake
} from 'lucide-react';

const ideaIcons = {
  'protocolo-degustacao': UserCheck,
  'cofre-oportunidades': Vault,
  'calendario-vivo': CalendarClock,
  'salas-hora': Clock,
  'prevenda-confra': PartyPopper,
  'noite-vira-anuncio': Video,
  'rede-parceiros': Handshake
};

export function Objectives() {
  const { expansion, newIdeasSection } = goals2027Data;

  return (
    <section
      id="metas-2027"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {goals2027Data.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-12 text-balance">
            {goals2027Data.title}
          </h2>
        </FadeIn>

        {/* 1. Meta 2027 */}
        <FadeIn delay={0.05} className="mb-8">
          <div className="bg-brand-black/92 border border-brand-gold/40 rounded-[16px] p-8 md:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">
              <Target className="w-4 h-4 text-brand-gold" />
              <span>Metas 2027 · Sustentação &amp; Escala</span>
            </div>

            <div className="grid grid-cols-1 gap-8 items-center">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums">
                    {expansion.targetRangeLabel}
                  </span>
                </div>
                <p className="text-sm font-bold text-brand-gold uppercase tracking-wider mt-3 tabular-nums">
                  {expansion.mediaBudgetLabel}
                </p>
                <p className="text-sm text-brand-ivory/80 mt-2">
                  {expansion.attendanceImpact}
                </p>
                <p className="text-sm text-brand-gold-light/90 font-medium mt-1.5">
                  {expansion.campaignAttributionNote}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 2. Inovações 2027 Expandido */}
        <FadeIn delay={0.18}>
          <div className="bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-8 md:p-10">
            {/* Header */}
            <div className="pb-6 mb-8 border-b border-brand-gold/20">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                  <Lightbulb className="w-4 h-4 text-brand-gold-light" />
                  <span>{newIdeasSection.eyebrow}</span>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold/80">
                  {newIdeasSection.legend}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-ivory leading-snug text-balance">
                {newIdeasSection.title}
              </h3>
            </div>

            {/* Layers: Dinheiro Rápido & Crescimento */}
            <div className="space-y-10">
              {newIdeasSection.layers.map((layerGroup) => (
                <div key={layerGroup.layer} className="space-y-8">
                    {/* Fronts inside this Layer */}
                    <div className="space-y-8">
                      {layerGroup.fronts.map((front) => (
                        <div key={front.id}>
                          <h4 className="text-lg font-heading font-bold text-brand-gold mb-4">
                            {front.frontTitle}
                          </h4>

                          <div
                            className={`grid grid-cols-1 gap-5 ${
                              front.ideas.length === 3
                                ? 'lg:grid-cols-3 md:grid-cols-2'
                                : 'md:grid-cols-2'
                            }`}
                          >
                            {front.ideas.map((idea) => {
                              const Icon =
                                ideaIcons[idea.id as keyof typeof ideaIcons] ?? Lightbulb;
                              return (
                                <div
                                  key={idea.id}
                                  className="bg-brand-surface/85 border border-brand-gold/25 rounded-[14px] p-6 flex flex-col justify-between"
                                >
                                  <div>
                                    {/* Card Top */}
                                    <div className="flex items-start justify-between gap-3 mb-4">
                                      <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-[10px] bg-brand-black/90 border border-brand-gold/25 flex items-center justify-center shrink-0">
                                          <Icon className="w-4 h-4 text-brand-gold-light" />
                                        </div>
                                        <div>
                                          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold">
                                            {idea.marker} · {idea.markerLabel}
                                          </div>
                                          <h5 className="text-lg font-heading font-bold text-brand-ivory leading-tight">
                                            {idea.title}
                                          </h5>
                                        </div>
                                      </div>
                                    </div>

                                    {/* 4-Step Executive Breakdown */}
                                    <dl className="space-y-2.5 text-xs">
                                      <div>
                                        <dt className="text-[10px] font-bold uppercase tracking-wider text-brand-ivory/55">
                                          Problema de hoje
                                        </dt>
                                        <dd className="text-brand-ivory/85 leading-relaxed">
                                          {idea.problem}
                                        </dd>
                                      </div>
                                      <div>
                                        <dt className="text-[10px] font-bold uppercase tracking-wider text-brand-gold/85">
                                          A Ideia
                                        </dt>
                                        <dd className="text-brand-ivory/90 leading-relaxed">
                                          {idea.idea}
                                        </dd>
                                      </div>
                                      <div className="pt-2 border-t border-brand-gold/15">
                                        <dt className="text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                                          Impacto
                                        </dt>
                                        <dd className="text-brand-gold-light font-semibold leading-relaxed">
                                          {idea.impact}
                                        </dd>
                                      </div>
                                      <div className="pt-2 border-t border-brand-gold/15">
                                        <dt className="text-[10px] font-bold uppercase tracking-wider text-brand-ivory/65">
                                          O que precisamos de vocês
                                        </dt>
                                        <dd className="text-brand-ivory/85 leading-relaxed">
                                          {idea.clientNeed}
                                        </dd>
                                      </div>
                                    </dl>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
