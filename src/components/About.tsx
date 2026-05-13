'use client';

import { useLanguage } from '@/lib/language-context';
import { Heart, Armchair, Sparkles } from 'lucide-react';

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
          <div className="flex items-center justify-center gap-4">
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
      </div>
    </section>
  );
}
