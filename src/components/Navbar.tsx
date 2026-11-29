'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const switchLocale = locale === 'es' ? 'en' : 'es';
  const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';

  const links = [
    { href: `#services`, label: t('services') },
    { href: `#portfolio`, label: t('portfolio') },
    { href: `#about`, label: t('about') },
    { href: `#contact`, label: t('contact') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-background/90 backdrop-blur-md border-b border-border/70 shadow-[0_1px_0_0_rgba(0,0,0,0.2)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="font-display text-[1.05rem] font-semibold tracking-tight hover:text-accent transition-colors"
        >
          Jorsh
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-foreground transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}

          <Link
            href={`/${switchLocale}${pathWithoutLocale}`}
            className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-control-border hover:border-accent hover:text-accent transition-colors"
          >
            {switchLocale.toUpperCase()}
          </Link>

          <a
            href="#contact"
            className="text-sm font-medium bg-primary text-foreground px-4 py-2 rounded-full hover:bg-primary-hover hover:shadow-brand transition-all duration-300"
          >
            {t('cta')}
          </a>
        </nav>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-card/95 backdrop-blur-md border-t border-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-muted hover:text-foreground py-2.5"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-3 border-t border-border/50 mt-2">
                <Link
                  href={`/${switchLocale}${pathWithoutLocale}`}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-control-border hover:border-accent hover:text-accent transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {switchLocale.toUpperCase()}
                </Link>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium bg-primary text-foreground px-4 py-2 rounded-full hover:bg-primary-hover transition-colors"
                >
                  {t('cta')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
