'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();

  return (
    <footer className="border-t border-border/60 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <Link
              href={`/${locale}`}
              className="font-display text-base font-semibold tracking-tight hover:text-accent transition-colors"
            >
              Jorsh
            </Link>
            <p className="text-xs text-muted mt-1.5">{t('rights')}</p>
          </div>

          <div className="flex items-center gap-5 text-sm text-muted">
            <a
              href="https://instagram.com/jossa_87"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/584120563107"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="https://discord.com/users/jogie_so"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
