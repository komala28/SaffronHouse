import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { galleryImages } from '@/data/gallery';
import { cn } from '@/utils/cn';
import SectionHeading from '@/components/SectionHeading';
import { Stagger, fadeUp } from '@/components/Reveal';

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % galleryImages.length)),
    []
  );
  const prev = useCallback(
    () =>
      setActive((i) =>
        i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length
      ),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, next, prev]);

  return (
    <section id="gallery" className="scroll-mt-20 bg-cream-100 py-24 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Gallery"
          title="A Feast for the Eyes"
          subtitle="Step inside our world — ambiance, artistry, and unforgettable plates."
        />

        <Stagger
          className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
        >
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.id}
              variants={fadeUp}
              onClick={() => setActive(i)}
              className={cn(
                'group relative overflow-hidden rounded-2xl shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                img.span ? 'row-span-2' : 'row-span-1'
              )}
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={cn(
                  'h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110',
                  img.span ? 'min-h-[280px]' : 'min-h-[160px]'
                )}
              />
              <div className="absolute inset-0 bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/40" />
              <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-gradient text-ink-950 shadow-gold">
                  <ZoomIn size={20} />
                </span>
              </span>
            </motion.button>
          ))}
        </Stagger>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-ink-950/90 p-4 backdrop-blur-md"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            <button
              onClick={close}
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream-50 transition hover:bg-white/10"
              aria-label="Close preview"
            >
              <X size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-cream-50 transition hover:bg-white/10 sm:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft size={26} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-cream-50 transition hover:bg-white/10 sm:right-8"
              aria-label="Next image"
            >
              <ChevronRight size={26} />
            </button>

            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="max-h-[82vh] max-w-3xl overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[active].src}
                alt={galleryImages[active].alt}
                className="max-h-[78vh] w-full object-contain"
              />
              <figcaption className="bg-ink-900/80 px-5 py-3 text-center text-sm text-cream-100/80">
                {galleryImages[active].alt}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
