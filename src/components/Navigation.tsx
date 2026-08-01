'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/language-context';
import { contactLinks } from '@/lib/site';
import { languageNames, languageFlags, type Language } from '@/lib/translations';
import { Menu, ChevronDown } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navLinks = [
  { key: 'about' as const, href: '#about' },
  { key: 'drinks' as const, href: '#drinks' },
  { key: 'events' as const, href: '#events' },
  { key: 'gallery' as const, href: '#gallery' },
  { key: 'location' as const, href: '#location' },
];

const languages: Language[] = ['en', 'ka', 'tr', 'ru'];

export default function Navigation() {
  const { lang, t, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-card shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-nana-yellow neon-glow" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              AURA BAR
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-nana-cream hover:text-nana-yellow transition-colors rounded-md hover:bg-white/5 min-h-[44px] flex items-center"
              >
                {t.nav[link.key]}
              </a>
            ))}
          </div>

          {/* Desktop Language Dropdown + Call Button */}
          <div className="hidden md:flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-all min-h-[44px] text-nana-cream hover:text-nana-yellow hover:bg-white/5 border border-white/10 hover:border-nana-yellow/30">
                  <span className="text-base">{languageFlags[lang]}</span>
                  <span>{languageNames[lang]}</span>
                  <ChevronDown className="size-4 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-nana-surface border-white/10 min-w-[160px]">
                {languages.map((l) => (
                  <DropdownMenuItem
                    key={l}
                    onClick={() => setLang(l)}
                    className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer ${
                      lang === l
                        ? 'text-nana-yellow bg-nana-yellow/10'
                        : 'text-nana-cream/70 hover:text-nana-cream hover:bg-white/5'
                    }`}
                  >
                    <span className="text-base">{languageFlags[l]}</span>
                    <span className="text-sm">{languageNames[l]}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              asChild
              size="sm"
              className="bg-nana-red hover:bg-nana-red/90 text-white font-semibold rounded-xl min-h-[44px]"
            >
              <a href={contactLinks.phone}>
                {t.nav.callNow}
              </a>
            </Button>
          </div>

          {/* Mobile: Language Dropdown + Menu */}
          <div className="md:hidden flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 px-2 py-1 text-sm rounded-lg min-h-[44px] min-w-[44px] text-nana-cream border border-white/10">
                  <span>{languageFlags[lang]}</span>
                  <span className="text-xs">{lang.toUpperCase()}</span>
                  <ChevronDown className="size-3 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-nana-surface border-white/10">
                {languages.map((l) => (
                  <DropdownMenuItem
                    key={l}
                    onClick={() => setLang(l)}
                    className={`flex items-center gap-2 px-3 py-2 cursor-pointer ${
                      lang === l
                        ? 'text-nana-yellow bg-nana-yellow/10'
                        : 'text-nana-cream/70 hover:text-nana-cream hover:bg-white/5'
                    }`}
                  >
                    <span>{languageFlags[l]}</span>
                    <span className="text-sm">{languageNames[l]}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-nana-cream min-w-[48px] min-h-[48px]">
                  <Menu className="size-6" />
                  <span className="sr-only">{t.nav.menu}</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                closeLabel={t.nav.close}
                className="bg-nana-dark border-white/10 w-72"
              >
                <SheetTitle className="text-nana-yellow neon-glow text-2xl" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  AURA BAR
                </SheetTitle>
                <div className="flex flex-col gap-2 mt-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.key}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="px-4 py-3 text-lg font-medium text-nana-cream hover:text-nana-yellow transition-colors rounded-lg hover:bg-white/5 min-h-[48px] flex items-center"
                    >
                      {t.nav[link.key]}
                    </a>
                  ))}

                  <div className="border-t border-white/10 mt-4 pt-4">
                    <a
                      href={contactLinks.phone}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-center px-4 py-3 bg-nana-red text-white font-semibold rounded-lg min-h-[48px]"
                    >
                      {t.nav.callNow}
                    </a>
                  </div>

                  <div className="border-t border-white/10 mt-4 pt-4">
                    <p className="text-xs text-muted-foreground mb-2 px-4">{t.nav.language}</p>
                    <div className="flex flex-col gap-1">
                      {languages.map((l) => (
                        <button
                          key={l}
                          onClick={() => { setLang(l); setOpen(false); }}
                          className={`px-4 py-3 text-sm rounded-lg transition-all min-h-[48px] flex items-center gap-2 ${
                            lang === l
                              ? 'text-nana-yellow bg-white/10'
                              : 'text-nana-cream/60 hover:text-nana-cream hover:bg-white/5'
                          }`}
                        >
                          <span className="text-lg">{languageFlags[l]}</span>
                          <span>{languageNames[l]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
