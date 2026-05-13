'use client';

import { useLanguage } from '@/lib/language-context';
import { languageNames, languageFlags, type Language } from '@/lib/translations';
import { ChevronDown } from 'lucide-react';
import SocialLinks from '@/components/SocialLinks';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const languages: Language[] = ['en', 'ka', 'tr', 'ru'];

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
          <SocialLinks variant="footer" />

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
