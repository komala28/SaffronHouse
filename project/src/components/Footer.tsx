import { UtensilsCrossed, MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { siteInfo, navLinks, openingHours } from '@/data/site';

const socialIcons = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  youtube: FaYoutube,
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-ink-950 text-cream-100/70">
      <div className="container-px py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-6">
            <button
              onClick={() => go('#home')}
              className="flex items-center gap-2.5 focus:outline-none"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/60 text-gold-400">
                <UtensilsCrossed size={20} strokeWidth={1.5} />
              </span>
              <span className="font-display text-2xl font-semibold text-cream-50">
                {siteInfo.name}
              </span>
            </button>
            <p className="mt-4 text-sm leading-relaxed">{siteInfo.description}</p>
            <div className="mt-5 flex gap-2.5">
              {siteInfo.socials.map((s) => {
                const Icon = socialIcons[s.icon as keyof typeof socialIcons];
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-cream-100/80 transition hover:border-gold-500 hover:bg-gold-gradient hover:text-ink-950"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg text-cream-50">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="text-sm transition hover:text-gold-300"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg text-cream-50">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold-500" />
                <span>{siteInfo.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteInfo.phone.replace(/[^+\d]/g, '')}`}
                  className="flex gap-3 transition hover:text-gold-300"
                >
                  <Phone size={17} className="mt-0.5 shrink-0 text-gold-500" />
                  <span>{siteInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="flex gap-3 transition hover:text-gold-300"
                >
                  <Mail size={17} className="mt-0.5 shrink-0 text-gold-500" />
                  <span>{siteInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg text-cream-50">
              <Clock size={17} className="text-gold-500" /> Opening Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {openingHours.map((row) => (
                <li key={row.day} className="flex justify-between">
                  <span>{row.day.slice(0, 3)}</span>
                  <span className={row.hours === 'Closed' ? 'text-red-400/70' : 'text-gold-300'}>
                    {row.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-cream-100/50">
            © {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-cream-100/50">
            <a href="#" className="transition hover:text-gold-300">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-gold-300">
              Terms &amp; Conditions
            </a>
          </div>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-gold-300 transition hover:border-gold-500 hover:bg-gold-gradient hover:text-ink-950"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
