'use client';

import { useLanguage } from '@/lib/language-context';
import { Heart, Armchair, Sparkles } from 'lucide-react';
import SocialLinks from '@/components/SocialLinks';

export default function About() {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: <Heart className="size-8 text-nana-pink" />,
      title: t.about.ladies,
      desc: t.about.ladiesDesc,
      border: 'border-t-nana-pink',
      glow: 'shadow-nana-pink/10',
    },
    {
      icon: <Armchair className="size-8 text-nana-yellow" />,
      title: t.about.tables,
      desc: t.about.tablesDesc,
      border: 'border-t-nana-yellow',
      glow: 'shadow-nana-yellow/10',
    },
    {
      icon: <Sparkles className="size-8 text-nana-green" />,
      title: t.about.welcome,
      desc: t.about.welcomeDesc,
      border: 'border-t-nana-green',
      glow: 'shadow-nana-green/10',
    },
  ];

  return (
    <section id="about" className="relative py-20 px-4 overflow-hidden">
      {/* Warm Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-br from-nana-pink/10 via-nana-orange/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Heading */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-nana-yellow text-center mb-4 neon-glow"
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
        >
          {t.about.heading}
        </h2>

        {/* Decorative subtitle */}
        <p
          className="text-center text-nana-pink/80 text-lg sm:text-xl mb-10 sm:mb-14"
          style={{ fontFamily: 'Dancing Script, cursive' }}
        >
          {t.about.subtitle}
        </p>

        {/* Paragraphs */}
        <div className="max-w-3xl mx-auto text-center space-y-5 mb-14">
          <p className="text-nana-cream/90 text-base sm:text-lg leading-relaxed">
            {t.about.paragraph1}
          </p>
          <p className="text-nana-cream/90 text-base sm:text-lg leading-relaxed">
            {t.about.paragraph2}
          </p>
          <p
            className="text-nana-yellow font-semibold text-lg sm:text-xl"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            {t.about.paragraph3}
          </p>
        </div>

        {/* Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className={`glass-card rounded-2xl p-6 text-center border-t-2 ${pillar.border} shadow-lg ${pillar.glow} hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className="flex justify-center mb-4">
                {pillar.icon}
              </div>
              <h3
                className="text-xl font-semibold text-white mb-2"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                {pillar.title}
              </h3>
              <p className="text-nana-cream/70 text-sm leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="text-center">
          <p className="text-nana-cream/60 text-sm uppercase tracking-wider mb-4">
            {t.about.social}
          </p>
          <SocialLinks className="justify-center" />
        </div>
      </div>
    </section>
  );
}
