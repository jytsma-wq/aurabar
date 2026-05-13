'use client';

import { useLanguage } from '@/lib/language-context';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/aurabar.batumi',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <circle cx="17" cy="7" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/aurabar.batumi',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@aurabar.batumi',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.16 15a6.34 6.34 0 0 0 6.33 6.33 6.34 6.34 0 0 0 6.34-6.33V8.54a8.27 8.27 0 0 0 3.76.94V6.04a4.83 4.83 0 0 1-0-.69z" />
      </svg>
    ),
  },
];

export default function Location() {
  const { t } = useLanguage();

  return (
    <section id="location" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-nana-yellow text-center mb-10 sm:mb-14 neon-glow"
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
        >
          {t.location.heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-nana-yellow/10 flex items-center justify-center">
                <MapPin className="size-6 text-nana-yellow" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-nana-yellow uppercase tracking-wider mb-1">
                  {t.location.address}
                </h3>
                <p className="text-nana-cream/90">{t.location.addressValue}</p>
              </div>
            </div>

            {/* Hours */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-nana-green/10 flex items-center justify-center">
                <Clock className="size-6 text-nana-green" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-nana-green uppercase tracking-wider mb-1">
                  {t.location.hours}
                </h3>
                <p className="text-nana-cream/90">{t.location.hoursValue}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-nana-red/10 flex items-center justify-center">
                <Phone className="size-6 text-nana-red" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-nana-red uppercase tracking-wider mb-1">
                  {t.location.phone}
                </h3>
                <a
                  href="tel:+995555123456"
                  className="text-nana-cream/90 hover:text-nana-yellow transition-colors text-lg font-medium"
                >
                  +995 555 123 456
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-xl p-3 text-nana-cream/70 hover:text-nana-yellow hover:border-nana-yellow/30 transition-all duration-300 min-w-[48px] min-h-[48px] flex items-center justify-center"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Map */}
          <div className="glass-card rounded-2xl overflow-hidden min-h-[300px] lg:min-h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2956.8!2d41.6355!3d41.6415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDM4JzI5LjQiTiA0McKwMzgnMDcuOCJF!5e0!3m2!1sen!2sge!4v1700000000000!5m2!1sen!2sge"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '300px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aura Bar Location - Old Center Batumi"
              className="w-full h-full min-h-[300px] lg:min-h-[450px]"
            />
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10">
          <Button
            asChild
            className="bg-nana-green hover:bg-nana-green/90 text-nana-dark font-semibold px-8 py-6 text-lg min-h-[48px] rounded-xl shadow-lg shadow-nana-green/20 animate-color-pulse"
          >
            <a
              href="https://wa.me/995555123456"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-5 mr-2" />
              {t.location.callOrWhatsapp}
            </a>
          </Button>
          <p className="text-nana-cream/50 text-sm mt-4">
            {t.location.noReservation}
          </p>
        </div>
      </div>
    </section>
  );
}
