import { motion } from 'framer-motion';
import { Leaf, ChefHat, Wine, Users, Star } from 'lucide-react';
import { menuItems } from '@/data/menu';
import { features, stats, chef, openingHours } from '@/data/site';
import SectionHeading from '@/components/SectionHeading';
import { Reveal, Stagger, fadeUp, scaleIn } from '@/components/Reveal';

const iconMap = { Leaf, ChefHat, Wine, Users };

/* ----------------------------- Featured Dishes ---------------------------- */
export function FeaturedDishes() {
  const featured = menuItems.filter((m) => m.tags.includes('Popular')).slice(0, 3);
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="bg-cream-50 py-24 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Chef's Selection"
          title="Featured Dishes"
          subtitle="A curated taste of our most-loved creations, crafted to begin your journey."
        />

        <Stagger className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((dish) => (
            <motion.article
              key={dish.id}
              variants={scaleIn}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-900/5"
            >
              <div className="hover-zoom relative h-60">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-xs font-semibold text-ink-950 shadow-gold">
                  Popular
                </span>
                <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-ink-950/70 px-2.5 py-1 text-xs font-medium text-gold-300 backdrop-blur">
                  <Star size={12} className="fill-gold-400 text-gold-400" />
                  {dish.rating}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl text-ink-900">{dish.name}</h3>
                  <span className="font-display text-lg font-semibold text-gold-600">
                    ${dish.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{dish.description}</p>
              </div>
            </motion.article>
          ))}
        </Stagger>

        <Reveal className="mt-12 text-center" delay={0.1}>
          <button onClick={() => scrollTo('#menu')} className="btn-outline-dark">
            Explore Full Menu
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Why Choose Us ----------------------------- */
export function WhyChooseUs() {
  return (
    <section className="bg-ink-950 py-24 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Why Saveur"
          title="A Dining Experience Like No Other"
          subtitle="Every detail — from the ingredients to the ambiance — is designed to delight."
          light
        />

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => {
            const Icon = iconMap[f.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={f.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-colors hover:border-gold-500/40"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-gradient text-ink-950 shadow-gold">
                  <Icon size={26} strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-xl text-cream-50">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream-100/65">{f.text}</p>
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* --------------------------------- Stats ---------------------------------- */
export function Stats() {
  return (
    <section className="relative overflow-hidden bg-gold-600 py-20">
      <div className="absolute inset-0 bg-gold-gradient opacity-95" />
      <div className="container-px relative">
        <Stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display text-4xl font-semibold text-ink-950 sm:text-5xl"
              >
                {s.value.toLocaleString()}
                {s.suffix}
              </motion.div>
              <p className="mt-2 text-sm font-medium uppercase tracking-wider text-ink-900/70">
                {s.label}
              </p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------------------------- Chef ---------------------------------- */
export function ChefIntro() {
  return (
    <section className="bg-cream-100 py-24 sm:py-28">
      <div className="container-px grid items-center gap-12 lg:grid-cols-2">
        <Reveal variants={scaleIn} className="relative">
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img
              src={chef.image}
              alt={chef.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-ink-950 px-6 py-5 text-cream-50 shadow-card sm:block">
            <p className="font-display text-3xl text-gold-400">20+</p>
            <p className="text-xs uppercase tracking-wider text-cream-100/70">Years of Craft</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Meet the Master"
            title={chef.name}
            align="left"
          />
          <Reveal delay={0.1}>
            <p className="mt-3 font-display text-lg italic text-gold-700">{chef.title}</p>
            <p className="mt-5 text-base leading-relaxed text-ink-600">{chef.bio}</p>
            <blockquote className="mt-6 border-l-2 border-gold-500 pl-5 font-display text-lg italic text-ink-800">
              {chef.signature}
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Opening Hours ----------------------------- */
export function OpeningHours() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-28">
      <div className="container-px grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold-500" />
            Plan Your Visit
          </span>
          <h2 className="mt-4 font-display text-3xl text-cream-50 sm:text-4xl lg:text-5xl">
            Opening Hours
          </h2>
          <div className="mt-4 h-px w-24 bg-gold-gradient" />
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream-100/70">
            Join us for lunch, dinner, and weekend brunch. We recommend reserving in advance,
            especially for weekend service.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
            {openingHours.map((row) => {
              const isToday = row.day === today;
              return (
                <li
                  key={row.day}
                  className={`flex items-center justify-between px-6 py-4 ${
                    isToday ? 'bg-gold-500/10' : ''
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-cream-50">
                    {isToday && (
                      <span className="h-2 w-2 rounded-full bg-gold-400" aria-hidden />
                    )}
                    {row.day}
                  </span>
                  <span
                    className={`text-sm ${
                      row.hours === 'Closed'
                        ? 'text-red-400/80'
                        : isToday
                        ? 'font-semibold text-gold-300'
                        : 'text-cream-100/70'
                    }`}
                  >
                    {row.hours}
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
