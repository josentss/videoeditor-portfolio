'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: '',
    vimeoId: '1241859011',
  },
  {
    id: 2,
    title: '',
    vimeoId: '1241859213',
  },
  {
    id: 3,
    title: '',
    vimeoId: '1241859351',
  },
  {
    id: 4,
    title: '',
    vimeoId: '1241859627',
  },
];

export function Portfolio() {
  const t = useTranslations('portfolio');

  return (
    <section id="portfolio" className="py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] mb-3">
            {t('title')}
          </h2>
          <p className="text-muted max-w-md text-base sm:text-lg">{t('subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: 0.65,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="group relative"
            >
              <div className="aspect-[9/16] rounded-xl sm:rounded-2xl overflow-hidden border border-border bg-card/50 relative transition-colors duration-300 group-hover:border-accent/30">
                {project.vimeoId ? (
                  <iframe
                    src={`https://player.vimeo.com/video/${project.vimeoId}?background=1&autoplay=1&loop=1&muted=1&autopause=0`}
                    title={project.title || `Video ${project.id}`}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full pointer-events-none scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-b from-card to-background">
                    <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center mb-3 group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                      <svg
                        className="w-4 h-4 text-muted group-hover:text-accent transition-colors"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <p className="text-[11px] sm:text-xs text-muted leading-snug px-1">
                      {t('comingSoon')}
                    </p>
                  </div>
                )}
              </div>
              {project.title && (
                <p className="mt-2.5 text-sm font-medium text-foreground/75 truncate group-hover:text-foreground transition-colors">
                  {project.title}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
