'use client';

import type { ReactNode } from 'react';
import { useLanguage } from '@/lib/language-context';
import { drinkMenus, type DrinkCategory, type DrinkItem, type DrinkTab } from '@/lib/drink-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Beer, Wine, Coffee, GlassWater, Sparkles, Martini } from 'lucide-react';

function DrinkCard({ drink, accentColor }: { drink: DrinkItem; accentColor: string }) {
  return (
    <div className="glass-card rounded-xl p-4 hover:scale-[1.01] transition-transform duration-200 flex items-start justify-between gap-3">
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-white text-sm sm:text-base leading-tight">{drink.name}</h4>
        {drink.desc ? (
          <p className="text-nana-cream/70 text-xs sm:text-sm mt-0.5">{drink.desc}</p>
        ) : null}
      </div>
      <span className={`text-sm font-bold whitespace-nowrap ${accentColor}`}>
        {drink.price}
      </span>
    </div>
  );
}

function CategoryHeader({ name, color }: { name: string; color: string }) {
  return (
    <div className="flex items-center gap-3 mt-6 mb-3 first:mt-0 first:mb-3">
      <div className={`w-1 h-6 rounded-full ${color}`} />
      <h3 className="text-base sm:text-lg font-semibold text-white">{name}</h3>
    </div>
  );
}

function DrinkSection({ categories, accentColor }: { categories: DrinkCategory[]; accentColor: string }) {
  return (
    <div>
      {categories.map((cat) => (
        <div key={cat.name}>
          <CategoryHeader name={cat.name} color={cat.color} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cat.items.map((item) => (
              <DrinkCard key={`${cat.name}-${item.name}`} drink={item} accentColor={accentColor} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DrinksMenu() {
  const { lang, t } = useLanguage();
  const menu = drinkMenus[lang];

  const tabs: Array<{
    value: DrinkTab;
    label: string;
    icon: ReactNode;
    accent: string;
  }> = [
    { value: 'beer', label: t.drinks.beer, icon: <Beer className="size-4" />, accent: 'text-nana-yellow' },
    { value: 'whisky', label: t.drinks.whisky, icon: <GlassWater className="size-4" />, accent: 'text-nana-gold' },
    { value: 'vodka', label: t.drinks.vodka, icon: <Martini className="size-4" />, accent: 'text-nana-cream' },
    { value: 'mixed', label: t.drinks.mixed, icon: <Sparkles className="size-4" />, accent: 'text-nana-pink' },
    { value: 'wine', label: t.drinks.wine, icon: <Wine className="size-4" />, accent: 'text-nana-red' },
    { value: 'coffee', label: t.drinks.coffee, icon: <Coffee className="size-4" />, accent: 'text-nana-orange' },
  ];

  return (
    <section id="drinks" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-nana-yellow text-center mb-10 sm:mb-14 neon-glow"
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
        >
          {t.drinks.heading}
        </h2>

        <Tabs defaultValue="beer" className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-1 bg-nana-surface/80 p-1.5 rounded-xl h-auto mb-8">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm min-h-[44px] data-[state=active]:bg-nana-yellow/20 data-[state=active]:text-nana-yellow rounded-lg"
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <DrinkSection categories={menu[tab.value]} accentColor={tab.accent} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
