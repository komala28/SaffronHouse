import { motion } from 'framer-motion';
import { ChevronDown, Star, UtensilsCrossed } from 'lucide-react';
import { siteInfo } from '@/data/site';

export default function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      {/* Background image with Ken Burns zoom */}
      <div className="absolute inset-0">
        <motion.img
          src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Elegant candlelit restaurant interior"
          className="h-full w-full object-cover"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: 'easeOut' }}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/55 to-ink-950/85" />
        <div className="absolute inset-0 bg-radial-dark opacity-60" />
      </div>

      {/* Content */}
      <div className="container-px relative flex min-h-screen flex-col items-center justify-center pt-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="eyebrow justify-center text-gold-300"
        >
          <span className="h-px w-8 bg-gold-400" />
          Est· Fine Dining
          <span className="h-px w-8 bg-gold-400" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 flex items-center gap-2 text-cream-100/80"
        >
          <UtensilsCrossed size={18} className="text-gold-400" strokeWidth={1.5} />
          <span className="text-sm tracking-[0.3em] uppercase">Welcome to {siteInfo.name}</span>
          <UtensilsCrossed size={18} className="text-gold-400" strokeWidth={1.5} />
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-cream-50 sm:text-6xl lg:text-7xl"
        >
          Where Every Plate
          <br />
          <span className="shimmer-text italic">Tells a Story</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/75 sm:text-lg"
        >
          {siteInfo.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
        >
          <button onClick={() => scrollTo('#reservation')} className="btn-gold">
            Reserve a Table
          </button>
          <button onClick={() => scrollTo('#menu')} className="btn-ghost">
            View Menu
          </button>
        </motion.div>

        {/* Rating chip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 flex items-center gap-3 rounded-full border border-cream-200/15 bg-white/5 px-5 py-2.5 backdrop-blur-md"
        >
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} className="fill-gold-400 text-gold-400" />
            ))}
          </div>
          <span className="text-sm text-cream-100/80">
            Rated 4.9/5 by 25,000+ guests
          </span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo('#menu')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gold-300/70 hover:text-gold-300"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to menu"
      >
        <ChevronDown size={28} />
      </motion.button>
    </section>
  );
}
