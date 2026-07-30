import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, User, MessageSquare } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { siteInfo, openingHours } from '@/data/site';
import SectionHeading from '@/components/SectionHeading';
import { cn } from '@/utils/cn';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const socialIcons = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  youtube: FaYoutube,
};

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();

  const [sent, setSent] = useState(false);

  const onSubmit = (data: ContactForm) =>
    new Promise<void>((resolve) => {
      setTimeout(() => {
        setSent(true);
        reset();
        resolve();
        setTimeout(() => setSent(false), 5000);
      }, 800);
    });

  const contactItems = [
    { icon: MapPin, label: 'Address', value: siteInfo.address },
    { icon: Phone, label: 'Phone', value: siteInfo.phone, href: `tel:${siteInfo.phone.replace(/[^+\d]/g, '')}` },
    { icon: Mail, label: 'Email', value: siteInfo.email, href: `mailto:${siteInfo.email}` },
  ];

  return (
    <section id="contact" className="scroll-mt-20 bg-cream-100 py-24 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Questions, events, or just saying hello — we'd love to hear from you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Left: info + map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {contactItems.map((item) => {
                const content = (
                  <div className="flex h-full flex-col items-start rounded-2xl bg-white p-5 shadow-soft ring-1 ring-ink-900/5 transition hover:shadow-card">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-ink-950">
                      <item.icon size={20} strokeWidth={1.6} />
                    </span>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gold-700">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-700">{item.value}</p>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>

            {/* Hours */}
            <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-ink-900/5">
              <h3 className="flex items-center gap-2 font-display text-lg text-ink-900">
                <Clock size={18} className="text-gold-600" /> Business Hours
              </h3>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {openingHours.map((row) => (
                  <li key={row.day} className="flex justify-between text-sm">
                    <span className="text-ink-600">{row.day}</span>
                    <span
                      className={cn(
                        row.hours === 'Closed' ? 'text-red-500' : 'text-ink-800'
                      )}
                    >
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl shadow-soft ring-1 ring-ink-900/5">
              <iframe
                title="Saveur restaurant location map"
                src={siteInfo.mapEmbed}
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.2]"
              />
            </div>
          </motion.div>

          {/* Right: contact form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-ink-900/5 sm:p-9"
          >
            <h3 className="font-display text-2xl text-ink-900">Send a Message</h3>
            <p className="mt-2 text-sm text-ink-600">
              We typically reply within a few hours during business days.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-800">
                  <User size={15} className="text-gold-600" /> Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className={inputCls(!!errors.name)}
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-800">
                  <Mail size={15} className="text-gold-600" /> Email
                </label>
                <input
                  type="email"
                  placeholder="you@email.com"
                  className={inputCls(!!errors.email)}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid email',
                    },
                  })}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-800">
                  <MessageSquare size={15} className="text-gold-600" /> Message
                </label>
                <textarea
                  rows={5}
                  placeholder="How can we help?"
                  className={cn(inputCls(!!errors.message), 'resize-none')}
                  {...register('message', {
                    required: 'Message is required',
                    minLength: { value: 10, message: 'Please enter at least 10 characters' },
                  })}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gold w-full disabled:opacity-70"
              >
                <Send size={16} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            {/* Socials */}
            <div className="mt-7 flex items-center gap-3 border-t border-cream-200 pt-6">
              <span className="text-sm font-medium text-ink-700">Follow us:</span>
              <div className="flex gap-2.5">
                {siteInfo.socials.map((s) => {
                  const Icon = socialIcons[s.icon as keyof typeof socialIcons];
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="grid h-9 w-9 place-items-center rounded-full border border-cream-300 text-ink-700 transition hover:border-gold-500 hover:bg-gold-gradient hover:text-ink-950"
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 30, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[90] flex items-center gap-2 rounded-full bg-sage-500 px-5 py-3 text-sm font-medium text-cream-50 shadow-card"
            role="status"
          >
            <CheckCircle2 size={18} /> Message sent! We'll be in touch soon.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function inputCls(hasError: boolean) {
  return cn(
    'w-full rounded-xl border bg-cream-50 px-4 py-3 text-sm text-ink-900 outline-none transition focus:ring-2',
    hasError
      ? 'border-red-400 focus:ring-red-400/30'
      : 'border-cream-300 focus:border-gold-500 focus:ring-gold-400/30'
  );
}
