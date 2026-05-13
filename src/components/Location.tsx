'use client';

import { useLanguage } from '@/lib/language-context';
import { contactLinks, siteConfig } from '@/lib/site';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SocialLinks from '@/components/SocialLinks';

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
                  href={contactLinks.phone}
                  className="text-nana-cream/90 hover:text-nana-yellow transition-colors text-lg font-medium"
                >
                  {siteConfig.phone.display}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <SocialLinks className="gap-3" />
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
              href={contactLinks.whatsapp}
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
