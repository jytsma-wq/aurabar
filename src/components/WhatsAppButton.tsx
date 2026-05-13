'use client';

import { useLanguage } from '@/lib/language-context';
import { contactLinks } from '@/lib/site';

export default function WhatsAppButton() {
  const { t } = useLanguage();

  const message = encodeURIComponent(t.whatsapp.message);
  const href = `${contactLinks.whatsapp}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.ariaLabel}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-110 animate-bounce-gentle"
    >
      <svg
        viewBox="0 0 32 32"
        fill="white"
        className="size-7"
      >
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.744 3.052 9.378L1.054 31.29l6.118-1.962A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.31 22.606c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.324-5.66-1.216-4.748-1.97-7.804-6.78-8.038-7.094-.226-.314-1.886-2.512-1.886-4.79s1.194-3.398 1.618-3.864c.39-.43.872-.54 1.164-.54.29 0 .582.002.836.016.27.014.632-.102.988.754.37.884 1.258 3.07 1.368 3.294.11.224.184.484.038.78-.146.3-.22.484-.44.744-.22.26-.464.58-.662.778-.22.22-.448.46-.192.902.256.442 1.14 1.878 2.448 3.042 1.682 1.498 3.1 1.962 3.542 2.184.44.22.698.184.956-.112.258-.296 1.108-1.292 1.404-1.736.296-.444.592-.368.998-.22.406.148 2.578 1.216 3.02 1.436.44.22.734.33.844.512.11.18.11 1.068-.28 2.166z" />
      </svg>
    </a>
  );
}
