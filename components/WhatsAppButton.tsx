'use client';

import { motion } from 'framer-motion';
import { waLink } from '@/lib/site';

export default function WhatsAppButton() {
  return (
    <div className="floating-whatsapp fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      <motion.a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Weavon on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl"
      >
        {/* Expanding hollow ring waves */}
        <span
          className="whatsapp-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]"
          aria-hidden
        />
        <span
          className="whatsapp-ring whatsapp-ring-delayed pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]"
          aria-hidden
        />

        <svg viewBox="0 0 32 32" className="relative h-7 w-7 fill-current" aria-hidden>
          <path d="M16.02 3C8.84 3 3.02 8.8 3.02 15.96c0 2.29.6 4.52 1.74 6.49L3 29l6.72-1.74a13 13 0 0 0 6.3 1.6h.01c7.17 0 13-5.8 13-12.96S23.2 3 16.02 3zm0 23.7h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.23-3.99 1.03 1.07-3.88-.26-.4a10.7 10.7 0 0 1-1.65-5.7c0-5.95 4.86-10.8 10.84-10.8 2.9 0 5.62 1.12 7.67 3.17a10.7 10.7 0 0 1 3.17 7.64c0 5.95-4.86 10.67-10.94 10.67zm5.95-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.74.16-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.7.08-.33-.16-1.38-.51-2.62-1.62a9.8 9.8 0 0 1-1.81-2.25c-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.7s1.17 3.14 1.33 3.36c.16.22 2.3 3.5 5.57 4.91.78.33 1.38.53 1.86.68.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.63-.38z" />
        </svg>
      </motion.a>
    </div>
  );
}
