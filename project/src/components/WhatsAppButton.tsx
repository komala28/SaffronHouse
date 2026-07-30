import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { X } from 'lucide-react';
import { siteInfo } from '@/data/site';

export default function WhatsAppButton() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const message = encodeURIComponent('Hello! I would like to reserve a table.');
  const href = `https://wa.me/${siteInfo.whatsapp}?text=${message}`;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className="fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3"
        >
          {/* Chat popup */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="w-72 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-ink-900/10"
              >
                <div className="flex items-center justify-between bg-[#25D366] px-4 py-3 text-white">
                  <div className="flex items-center gap-2">
                    <FaWhatsapp size={20} />
                    <span className="text-sm font-semibold">Chat with us</span>
                  </div>
                  <button onClick={() => setOpen(false)} aria-label="Close chat">
                    <X size={18} />
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-sm text-ink-700">
                    Hi there! Have a question or want to reserve a table? Message us on WhatsApp
                    and we'll reply right away.
                  </p>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  >
                    <FaWhatsapp size={18} /> Start Chat
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating button */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Open WhatsApp chat"
            className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-card transition hover:scale-105"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
            {open ? <X size={24} /> : <FaWhatsapp size={28} />}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
