'use client';

import { useTranslations } from 'next-intl';
import { motion, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease },
  },
};

export function Services() {
  const t = useTranslations('services');

  const packages = [
    {
      key: 'basic',
      name: t('basic.name'),
      price: t('basic.price'),
      desc: t('basic.desc'),
    },
    {
      key: 'intermediate',
      name: t('intermediate.name'),
      price: t('intermediate.price'),
      desc: t('intermediate.desc'),
      featured: true,
    },
    {
      key: 'advanced',
      name: t('advanced.name'),
      price: t('advanced.price'),
      desc: t('advanced.desc'),
    },
  ];

  return (
    <section id="services" className="py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-14 sm:mb-16">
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

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="grid md:grid-cols-3 gap-4 sm:gap-5"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.key}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className={`relative rounded-2xl p-6 sm:p-7 border transition-colors duration-300 ${
                pkg.featured
                  ? 'bg-card border-accent/35 shadow-[0_0_50px_-15px_rgba(139,107,42,0.3)]'
                  : 'bg-card/40 border-border hover:border-secondary/70'
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-2.5 left-5 text-[10px] font-semibold uppercase tracking-wider bg-accent text-background px-2.5 py-1 rounded-full">
                  Popular
                </span>
              )}
              <h3 className="font-display text-lg sm:text-xl font-semibold mb-1.5">
                {pkg.name}
              </h3>
              <p className="text-xl sm:text-2xl font-semibold text-accent mb-4 tracking-tight">
                {pkg.price}
              </p>
              <p className="text-sm text-muted leading-relaxed mb-7">{pkg.desc}</p>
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
      </div>
    </section>
  );
}
