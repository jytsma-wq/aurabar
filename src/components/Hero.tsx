'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { contactLinks } from '@/lib/site';
import { Phone, MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-bar.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="absolute inset-0 object-cover"
      />
      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-nana-dark" />

      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-nana-pink/8 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-nana-yellow/6 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-nana-green/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Decorative Bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="animate-float-up absolute bottom-0 left-[10%] w-4 h-4 rounded-full bg-nana-yellow/20"
          style={{ animationDuration: '8s', animationDelay: '0s' }}
        />
        <div
          className="animate-float-up absolute bottom-0 left-[30%] w-6 h-6 rounded-full bg-nana-pink/15"
          style={{ animationDuration: '12s', animationDelay: '2s' }}
        />
        <div
          className="animate-float-up absolute bottom-0 left-[55%] w-3 h-3 rounded-full bg-nana-green/20"
          style={{ animationDuration: '10s', animationDelay: '4s' }}
        />
        <div
          className="animate-float-up absolute bottom-0 left-[75%] w-5 h-5 rounded-full bg-nana-orange/15"
          style={{ animationDuration: '9s', animationDelay: '1s' }}
        />
        <div
          className="animate-float-up absolute bottom-0 left-[90%] w-4 h-4 rounded-full bg-nana-red/10"
          style={{ animationDuration: '11s', animationDelay: '3s' }}
        />
      </div>

      {/* Falling Hearts / Petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-petal absolute top-0 left-[15%] text-nana-pink/20 text-2xl" style={{ animationDuration: '15s', animationDelay: '0s' }}>&#10084;</div>
        <div className="animate-petal absolute top-0 left-[45%] text-nana-red/15 text-xl" style={{ animationDuration: '18s', animationDelay: '4s' }}>&#10084;</div>
        <div className="animate-petal absolute top-0 left-[75%] text-nana-pink/10 text-3xl" style={{ animationDuration: '20s', animationDelay: '8s' }}>&#10084;</div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* Location Label */}
        <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <MapPin className="size-4 text-nana-yellow" />
          <span className="text-nana-cream/80 text-sm sm:text-base tracking-wider uppercase">
            {t.hero.location}
          </span>
        </div>

        {/* Main Title */}
        <h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-nana-yellow neon-glow mb-4 sm:mb-6 animate-fade-in-up"
          style={{ fontFamily: 'Playfair Display, Georgia, serif', animationDelay: '0.4s' }}
        >
          {t.hero.title}
        </h1>

        {/* Subtitle — emphasis on ladies */}
        <p
          className="text-xl sm:text-2xl md:text-3xl text-white font-medium mb-3 sm:mb-4 animate-fade-in-up"
          style={{ fontFamily: 'Dancing Script, cursive', animationDelay: '0.6s' }}
        >
          {t.hero.subtitle}
        </p>

        {/* Tagline */}
        <p
          className="text-sm sm:text-base text-nana-cream/70 mb-8 sm:mb-10 animate-fade-in-up"
          style={{ animationDelay: '0.8s' }}
        >
          {t.hero.tagline}
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: '1s' }}
        >
          <Button
            asChild
            className="bg-nana-green hover:bg-nana-green/90 text-nana-dark font-semibold px-8 py-6 text-base min-h-[48px] min-w-[48px] rounded-xl shadow-lg shadow-nana-green/20"
          >
            <a href={contactLinks.phone}>
              <Phone className="size-5 mr-2" />
              {t.hero.ctaCall}
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-nana-yellow text-nana-yellow hover:bg-nana-yellow/10 font-semibold px-8 py-6 text-base min-h-[48px] min-w-[48px] rounded-xl"
          >
            <a href="#drinks">
              {t.hero.ctaDrinks}
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#about"
          aria-label={t.hero.scrollToAbout}
          className="flex flex-col items-center text-nana-cream/40 hover:text-nana-cream/70 transition-colors"
        >
          <ChevronDown className="size-8 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
