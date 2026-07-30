import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef } from 'react';
import { reviews } from '@/data/reviews';
import SectionHeading from '@/components/SectionHeading';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function Testimonials() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="reviews" className="scroll-mt-20 bg-ink-950 py-24 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Our Guests"
          subtitle="Real stories from the people who make Saveur what it is — our guests."
          light
        />

        <div className="relative mt-14">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={28}
            slidesPerView={1}
            loop
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            onSwiper={(s) => (swiperRef.current = s)}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-14 testimonials-swiper"
          >
            {reviews.map((r) => (
              <SwiperSlide key={r.id} className="h-auto">
                <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm">
                  <Quote size={32} className="text-gold-500/50" />
                  <div className="mt-3 flex" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < r.rating ? 'fill-gold-400 text-gold-400' : 'text-cream-100/20'
                        }
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-cream-100/80">
                    "{r.text}"
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <img
                      src={r.image}
                      alt={r.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-gold-500/50"
                    />
                    <div>
                      <p className="font-display text-base text-cream-50">{r.name}</p>
                      <p className="text-xs text-cream-100/60">{r.role}</p>
                      <p className="mt-0.5 text-xs text-gold-400/80">{r.date}</p>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom nav buttons */}
          <div className="mt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream-50 transition hover:border-gold-400 hover:text-gold-300"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream-50 transition hover:border-gold-400 hover:text-gold-300"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
