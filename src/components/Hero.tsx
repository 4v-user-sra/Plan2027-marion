import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { openingData } from '../data';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const shapeSlowY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const shapeReverseY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const scrollToNext = () => {
    document.getElementById('performance-2026')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[88vh] bg-transparent text-brand-ivory overflow-hidden flex flex-col justify-center px-6 py-20 md:px-14 md:py-24 border-b border-brand-gold/20"
    >
      <motion.div
        style={{ y: shapeSlowY }}
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-[400px] h-[400px] md:w-[580px] md:h-[580px] bg-brand-gold/10 rounded-bl-[180px] border-l border-b border-brand-gold/20 pointer-events-none"
      />
      <motion.div
        style={{ y: shapeReverseY }}
        aria-hidden="true"
        className="absolute bottom-[-120px] -left-24 w-[320px] h-[320px] md:w-[460px] md:h-[460px] bg-brand-gold/10 rounded-tr-[160px] border-t border-r border-brand-gold/20 pointer-events-none"
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-heading font-bold tracking-tight leading-[1.03] text-brand-ivory text-balance"
        >
          {openingData.titlePrefix}{' '}
          <span className="text-brand-gold">{openingData.titleHighlight}</span>
          <span className="block text-2xl sm:text-4xl md:text-[40px] font-normal text-brand-gold-light mt-4">
            {openingData.client}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: 'easeOut' }}
          className="mt-11"
        >
          <button
            onClick={scrollToNext}
            className="inline-flex items-center justify-center gap-3 bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold px-7 py-4 rounded-[10px] text-sm uppercase tracking-wider transition-colors cursor-pointer"
          >
            Iniciar Apresentação
            <ArrowDown className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
