import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Star, Leaf, Drumstick } from 'lucide-react';
import { menuCategories, menuItems, type MenuCategory, type MenuItem } from '@/data/menu';
import { cn } from '@/utils/cn';
import SectionHeading from '@/components/SectionHeading';

type Filter = 'All' | MenuCategory;

const tagStyles: Record<string, string> = {
  Popular: 'bg-gold-gradient text-ink-950',
  New: 'bg-sage-500 text-cream-50',
  'Chef Special': 'bg-ink-900 text-gold-300',
};

function FoodCard({ item }: { item: MenuItem }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-900/5"
    >
      <div className="hover-zoom relative h-52">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                'rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm',
                tagStyles[tag]
              )}
            >
              {tag}
            </span>
          ))}
        </div>
        <span
          className={cn(
            'absolute right-3 top-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur',
            item.type === 'veg'
              ? 'bg-sage-500/90 text-cream-50'
              : 'bg-red-600/90 text-cream-50'
          )}
          aria-label={item.type === 'veg' ? 'Vegetarian' : 'Non-vegetarian'}
        >
          {item.type === 'veg' ? <Leaf size={12} /> : <Drumstick size={12} />}
          {item.type === 'veg' ? 'Veg' : 'Non-Veg'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg text-ink-900">{item.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-gold-600">
            <Star size={13} className="fill-gold-400 text-gold-400" />
            {item.rating}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{item.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-cream-200 pt-4">
          <span className="font-display text-xl font-semibold text-gold-600">
            ${item.price}
          </span>
          <button
            onClick={() =>
              document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="rounded-full border border-gold-500 px-4 py-1.5 text-xs font-semibold text-gold-700 transition-colors hover:bg-gold-gradient hover:text-ink-950"
          >
            Order at Table
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Menu() {
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = filter === 'All' || item.category === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  const filters: Filter[] = ['All', ...menuCategories];

  return (
    <section id="menu" className="scroll-mt-20 bg-cream-50 py-24 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Our Menu"
          title="Crafted to Delight"
          subtitle="Explore a world of flavors — from wood-fired pizzas to royal biryanis and decadent desserts."
        />

        {/* Search */}
        <div className="mx-auto mt-10 max-w-md">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search dishes"
              className="w-full rounded-full border border-cream-300 bg-white py-3 pl-11 pr-4 text-sm text-ink-900 shadow-soft outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-400/40"
            />
          </div>
        </div>

        {/* Category filter pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                filter === f
                  ? 'bg-gold-gradient text-ink-950 shadow-gold'
                  : 'border border-cream-300 bg-white text-ink-700 hover:border-gold-400 hover:text-gold-700'
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="font-display text-xl text-ink-700">No dishes found</p>
            <p className="mt-1 text-sm text-ink-600">
              Try a different search or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
