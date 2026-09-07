'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-[100svh] flex items-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden">
      {/* ambient glows */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[min(90vw,700px)] h-[min(90vw,700px)] bg-primary/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[300px] h-[300px] bg-accent/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-muted mb-7 font-medium"
            >
              {t('roles')}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.35rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold leading-[1.08] tracking-[-0.02em] mb-7"
            >
              {t('tagline')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-muted max-w-lg leading-relaxed mb-10"
            >
              {t('subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-3.5"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-primary text-foreground text-sm font-medium tracking-wide shadow-[0_0_0_0_rgba(78,5,0,0)] hover:shadow-[0_8px_30px_-6px_rgba(78,5,0,0.55)] hover:bg-secondary hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
              >
                {t('ctaPrimary')}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-border/80 text-foreground text-sm font-medium tracking-wide hover:border-accent hover:text-accent hover:bg-accent/5 active:scale-[0.98] transition-all duration-300"
              >
                {t('ctaSecondary')}
              </a>
            </motion.div>
          </div>

          {/* decorative vertical frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:col-span-4 justify-end"
          >
            <div className="relative w-44 h-72 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-accent/20 to-transparent transition-opacity duration-500" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-1">Format</p>
                <p className="text-sm font-medium tracking-wide">9:16 Vertical</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
