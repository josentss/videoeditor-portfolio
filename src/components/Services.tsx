'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

type Tab = 'single' | 'packs';

export function Services() {
  const t = useTranslations('services');
  const [tab, setTab] = useState<Tab>('single');

  const singlePackages = [
    {
      key: 'basic',
      name: t('single.basic.name'),
      price: t('single.basic.price'),
      range: null as string | null,
      points: t.raw('single.basic.points') as string[],
      featured: false,
    },
    {
      key: 'intermediate',
      name: t('single.intermediate.name'),
      price: t('single.intermediate.price'),
      range: null as string | null,
      points: t.raw('single.intermediate.points') as string[],
      featured: true,
    },
    {
      key: 'advanced',
      name: t('single.advanced.name'),
      price: t('single.advanced.price'),
      range: null as string | null,
      points: t.raw('single.advanced.points') as string[],
      featured: false,
    },
  ];

  const packPackages = [
    {
      key: 'starter',
      name: t('packs.starter.name'),
      price: t('packs.starter.price'),
      range: t('packs.starter.range'),
      points: t.raw('packs.starter.points') as string[],
      featured: false,
    },
    {
      key: 'growth',
      name: t('packs.growth.name'),
      price: t('packs.growth.price'),
      range: t('packs.growth.range'),
      points: t.raw('packs.growth.points') as string[],
      featured: true,
    },
    {
      key: 'scale',
      name: t('packs.scale.name'),
      price: t('packs.scale.price'),
      range: t('packs.scale.range'),
      points: t.raw('packs.scale.points') as string[],
      featured: false,
    },
  ];

  const packages = tab === 'single' ? singlePackages : packPackages;

  return (
    <section id="services" className="py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-[-0.02em]">
              {t('title')}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
            className="lg:col-span-6 lg:col-start-7 text-muted text-base sm:text-lg leading-relaxed self-end"
          >
            {t('subtitle')}
          </motion.p>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="flex justify-center mb-10 sm:mb-12"
        >
          <div className="inline-flex p-1 rounded-full border border-border bg-card/40">
            <button
              type="button"
              onClick={() => setTab('single')}
              className={`relative px-5 sm:px-6 py-2.5 text-sm font-medium rounded-full transition-colors duration-300 ${
                tab === 'single' ? 'text-foreground' : 'text-muted hover:text-foreground'
              }`}
            >
              {tab === 'single' && (
                <motion.span
                  layoutId="services-tab"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{t('tabSingle')}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('packs')}
              className={`relative px-5 sm:px-6 py-2.5 text-sm font-medium rounded-full transition-colors duration-300 ${
                tab === 'packs' ? 'text-foreground' : 'text-muted hover:text-foreground'
              }`}
            >
              {tab === 'packs' && (
                <motion.span
                  layoutId="services-tab"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{t('tabPacks')}</span>
            </button>
          </div>
        </motion.div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            variants={container}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-3 gap-4 sm:gap-5"
          >
            {packages.map((pkg) => (
              <motion.div
                key={`${tab}-${pkg.key}`}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className={`relative flex flex-col rounded-2xl p-6 sm:p-7 border transition-colors duration-300 ${
                  pkg.featured
                    ? 'bg-card border-accent/35 shadow-[0_0_50px_-15px_rgba(139,107,42,0.3)]'
                    : 'bg-card/40 border-border hover:border-secondary/70'
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-2.5 left-5 text-[10px] font-semibold uppercase tracking-wider bg-accent text-background px-2.5 py-1 rounded-full">
                    {t('popular')}
                  </span>
                )}

                <h3 className="font-display text-lg sm:text-xl font-semibold mb-1">
                  {pkg.name}
                </h3>

                {pkg.range && (
                  <p className="text-xs text-muted mb-2 tracking-wide">{pkg.range}</p>
                )}

                <p className="text-xl sm:text-2xl font-semibold text-accent mb-5 tracking-tight">
                  {pkg.price}
                </p>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {pkg.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-muted leading-snug"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center text-sm font-medium py-2.5 rounded-full transition-all duration-300 active:scale-[0.98] ${
                    pkg.featured
                      ? 'bg-primary text-foreground hover:bg-secondary hover:shadow-[0_6px_20px_-4px_rgba(78,5,0,0.45)]'
                      : 'border border-border hover:border-accent hover:text-accent hover:bg-accent/5'
                  }`}
                >
                  {t('cta')}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
