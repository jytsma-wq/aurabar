'use client';

import { useLanguage } from '@/lib/language-context';
import { languageNames, languageFlags, type Language } from '@/lib/translations';
import { ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const languages: Language[] = ['en', 'ka', 'tr', 'ru'];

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

export default function Footer() {
  const { lang, t, setLang } = useLanguage();

  return (
    <footer className="bg-nana-surface border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <span
            className="text-2xl font-bold text-nana-yellow neon-glow"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            AURA BAR
          </span>

          {/* Tagline */}
          <p
            className="text-nana-pink/60 text-base"
            style={{ fontFamily: 'Dancing Script, cursive' }}
          >
            {t.hero.subtitle}
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-nana-cream/50 hover:text-nana-yellow transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Language Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-all min-h-[44px] text-nana-cream/50 hover:text-nana-cream/80 border border-white/5 hover:border-white/10">
                <span className="text-base">{languageFlags[lang]}</span>
                <span>{languageNames[lang]}</span>
                <ChevronDown className="size-3 opacity-60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="bg-nana-surface border-white/10">
              {languages.map((l) => (
                <DropdownMenuItem
                  key={l}
                  onClick={() => setLang(l)}
                  className={`flex items-center gap-2 px-3 py-2 cursor-pointer ${
                    lang === l
                      ? 'text-nana-yellow bg-nana-yellow/10'
                      : 'text-nana-cream/50 hover:text-nana-cream/80 hover:bg-white/5'
                  }`}
                >
                  <span>{languageFlags[l]}</span>
                  <span className="text-sm">{languageNames[l]}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-nana-cream/30 text-sm">
              {t.footer.rights}
            </p>
            <p className="text-nana-cream/20 text-xs mt-1">
              {t.footer.madeWith}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
