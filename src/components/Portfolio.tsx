'use client';

import { useState, useRef } from 'react';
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

  const [activeAudioId, setActiveAudioId] = useState<number | null>(null);

  const iframeRefs = useRef<(HTMLIFrameElement | null)[]>([]);

  const handleAudioToggle = (targetId: number) => {
    const isCurrentlyActive = activeAudioId === targetId;
    const newActiveId = isCurrentlyActive ? null : targetId;

    setActiveAudioId(newActiveId);

    projects.forEach((project, index) => {
      const iframe = iframeRefs.current[index];
      if (iframe && iframe.contentWindow && project.vimeoId) {
        const shouldMute = project.vimeoId && project.id !== newActiveId;
        const message = JSON.stringify({
          method: 'setMuted',
          value: shouldMute,
        });
        iframe.contentWindow.postMessage(message, 'https://player.vimeo.com');
      }
    });
  };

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
          {projects.map((project, i) => {
            const hasAudio = activeAudioId === project.id;

            return (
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
                className="group relative cursor-pointer"
                onClick={() => project.vimeoId && handleAudioToggle(project.id)}
              >
                <div className="aspect-[9/16] rounded-xl sm:rounded-2xl overflow-hidden border border-border bg-card/50 relative transition-colors duration-300 group-hover:border-accent/30">
                  {project.vimeoId ? (
                    <>
                      <iframe
                        ref={(el) => {
                          iframeRefs.current[i] = el;
                        }}
                        src={`https://player.vimeo.com/video/${project.vimeoId}?background=1&autoplay=1&loop=1&muted=1&autopause=0`}
                        title={project.title || `Video ${project.id}`}
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full pointer-events-none scale-105"
                      />

                      {/* Botón flotante indicador de audio */}
                      <button
                        type="button"
                        aria-label={hasAudio ? "Silenciar audio" : "Activar audio"}
                        className={`absolute bottom-3 right-3 z-20 p-2.5 rounded-full backdrop-blur-md border shadow-lg transition-all duration-200 ${
                          hasAudio
                            ? "bg-accent text-accent-foreground border-accent scale-105"
                            : "bg-background/80 border-border text-foreground opacity-80 group-hover:opacity-100 hover:scale-105"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAudioToggle(project.id);
                        }}
                      >
                        {hasAudio ? (
                          // Icono de Audio encendido
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                          </svg>
                        ) : (
                          // Icono de Silenciado / Audio apagado
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                          </svg>
                        )}
                      </button>
                    </>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
