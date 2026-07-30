import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  User,
  Phone,
  Mail,
  Calendar,
  Clock,
  Users,
  PartyPopper,
  MessageSquare,
  CheckCircle2,
  UtensilsCrossed,
} from 'lucide-react';
import { openingHours, siteInfo } from '@/data/site';
import SectionHeading from '@/components/SectionHeading';
import { cn } from '@/utils/cn';

interface ReservationForm {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequest: string;
}

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM',
];

const occasions = ['Casual Dining', 'Birthday', 'Anniversary', 'Business', 'Date Night', 'Other'];

const todayStr = () => new Date().toISOString().split('T')[0];

export default function Reservation() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationForm>();

  const [submitted, setSubmitted] = useState<ReservationForm | null>(null);

  const onSubmit = (data: ReservationForm) => {
    // Simulate async submission
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setSubmitted(data);
        reset();
        resolve();
      }, 900);
    });
  };

  const errClass = 'text-red-500 text-xs mt-1';

  return (
    <section id="reservation" className="scroll-mt-20 bg-cream-50 py-24 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Reservation"
          title="Reserve Your Table"
          subtitle="Book your evening with us. We'll confirm your reservation within the hour."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white p-7 shadow-card ring-1 ring-ink-900/5 sm:p-9"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-sage-500 text-cream-50"
                  >
                    <CheckCircle2 size={40} />
                  </motion.span>
                  <h3 className="mt-6 font-display text-2xl text-ink-900">
                    Reservation Confirmed!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-ink-600">
                    Thank you, {submitted.fullName}. We've reserved a table for{' '}
                    {submitted.guests} on {submitted.date} at {submitted.time}. A confirmation
                    email is on its way.
                  </p>
                  <button
                    onClick={() => setSubmitted(null)}
                    className="btn-outline-dark mt-7"
                  >
                    Make Another Reservation
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="grid gap-5 sm:grid-cols-2"
                >
                  {/* Full Name */}
                  <Field label="Full Name" icon={User} error={errors.fullName?.message} full>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className={inputClass(!!errors.fullName)}
                      {...register('fullName', {
                        required: 'Full name is required',
                        minLength: { value: 2, message: 'Enter at least 2 characters' },
                      })}
                    />
                  </Field>

                  {/* Phone */}
                  <Field label="Phone Number" icon={Phone} error={errors.phone?.message}>
                    <input
                      type="tel"
                      placeholder="+1 (415) 555-0192"
                      className={inputClass(!!errors.phone)}
                      {...register('phone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^[+]?[\d\s()-]{7,18}$/,
                          message: 'Enter a valid phone number',
                        },
                      })}
                    />
                  </Field>

                  {/* Email */}
                  <Field label="Email" icon={Mail} error={errors.email?.message}>
                    <input
                      type="email"
                      placeholder="you@email.com"
                      className={inputClass(!!errors.email)}
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email',
                        },
                      })}
                    />
                  </Field>

                  {/* Date */}
                  <Field label="Date" icon={Calendar} error={errors.date?.message}>
                    <input
                      type="date"
                      min={todayStr()}
                      className={inputClass(!!errors.date)}
                      {...register('date', {
                        required: 'Date is required',
                        validate: (v) =>
                          v >= todayStr() || 'Date cannot be in the past',
                      })}
                    />
                  </Field>

                  {/* Time */}
                  <Field label="Time" icon={Clock} error={errors.time?.message}>
                    <select
                      className={inputClass(!!errors.time)}
                      defaultValue=""
                      {...register('time', { required: 'Please select a time' })}
                    >
                      <option value="" disabled>
                        Select time
                      </option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {/* Guests */}
                  <Field label="Number of Guests" icon={Users} error={errors.guests?.message}>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      defaultValue={2}
                      className={inputClass(!!errors.guests)}
                      {...register('guests', {
                        required: 'Number of guests is required',
                        min: { value: 1, message: 'At least 1 guest' },
                        max: { value: 20, message: 'Max 20 guests' },
                      })}
                    />
                  </Field>

                  {/* Occasion */}
                  <Field label="Occasion" icon={PartyPopper} error={errors.occasion?.message} full>
                    <select
                      className={inputClass(false)}
                      defaultValue="Casual Dining"
                      {...register('occasion')}
                    >
                      {occasions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {/* Special Request */}
                  <Field
                    label="Special Request"
                    icon={MessageSquare}
                    error={errors.specialRequest?.message}
                    full
                  >
                    <textarea
                      rows={3}
                      placeholder="Allergies, seating preferences, surprise plans..."
                      className={cn(inputClass(false), 'resize-none')}
                      {...register('specialRequest', {
                        maxLength: { value: 300, message: 'Max 300 characters' },
                      })}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-gold w-full disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-3xl bg-ink-950 p-7 text-cream-50">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-gradient text-ink-950">
                <UtensilsCrossed size={24} strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-display text-xl">Dining Hours</h3>
              <ul className="mt-4 space-y-2.5">
                {openingHours.map((row) => (
                  <li key={row.day} className="flex justify-between text-sm">
                    <span className="text-cream-100/70">{row.day}</span>
                    <span
                      className={row.hours === 'Closed' ? 'text-red-400/80' : 'text-gold-300'}
                    >
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-cream-300 bg-white p-7">
              <h3 className="font-display text-lg text-ink-900">Need Help?</h3>
              <p className="mt-2 text-sm text-ink-600">
                For large parties or private events, reach us directly.
              </p>
              <a
                href={`tel:${siteInfo.phone.replace(/[^+\d]/g, '')}`}
                className="mt-4 flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-gold-600"
              >
                <Phone size={16} /> {siteInfo.phone}
              </a>
              <a
                href={`mailto:${siteInfo.email}`}
                className="mt-2 flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-gold-600"
              >
                <Mail size={16} /> {siteInfo.email}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Field helper ------------------------------ */
function Field({
  label,
  icon: Icon,
  error,
  children,
  full,
}: {
  label: string;
  icon: LucideIcon;
  error?: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-800">
        <Icon size={15} className="text-gold-600" />
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    'w-full rounded-xl border bg-cream-50 px-4 py-3 text-sm text-ink-900 outline-none transition focus:ring-2',
    hasError
      ? 'border-red-400 focus:ring-red-400/30'
      : 'border-cream-300 focus:border-gold-500 focus:ring-gold-400/30'
  );
}
