
'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import WhatsApp from '@/components/icons/WhatsApp';
import Discord from '@/components/icons/Discord';

export function Contact() {
  const t = useTranslations('contact');

  const contacts = [
    {
      icon: Discord,
      label: t('discord'),
      value: 'jogie_so',
      href: 'https://discord.com/users/jogie_so',
    },
    {
      icon: Instagram,
      label: t('instagram'),
      value: '@jossa_87',
      href: 'https://instagram.com/jossa_87',
    },
    {
      icon: WhatsApp,
      label: t('whatsapp'),
      value: '+58 412-0563107',
      href: 'https://wa.me/584120563107',
    },
  ];

  return (
    <section id="contact" className="py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(90vw,700px)] h-[280px] bg-primary/12 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] mb-3">
            {t('title')}
          </h2>
          <p className="text-muted text-base sm:text-lg mb-12 sm:mb-14">{t('subtitle')}</p>

          <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 mb-10">
            {contacts.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col items-center gap-2.5 p-5 sm:p-6 rounded-2xl border border-border bg-card/30 hover:border-accent/50 hover:bg-card/70 transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-muted group-hover:text-accent transition-colors duration-300" />
                  <span className="text-[11px] uppercase tracking-[0.15em] text-muted">
                    {item.label}
                  </span>
                  <span className="font-medium text-sm">{item.value}</span>
                </motion.a>
              );
            })}
          </div>

          <p className="text-muted text-sm">{t('message')}</p>
        </motion.div>
      </div>
    </section>
  );
}
