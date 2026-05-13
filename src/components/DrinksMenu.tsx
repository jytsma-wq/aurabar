'use client';

import { useLanguage } from '@/lib/language-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Beer, Wine, Coffee, GlassWater, Sparkles, Martini } from 'lucide-react';

interface DrinkItem {
  name: string;
  desc: string;
  price: string;
}

interface DrinkCategory {
  name: string;
  color: string;
  items: DrinkItem[];
}

function DrinkCard({ drink, accentColor }: { drink: DrinkItem; accentColor: string }) {
  return (
    <div className="glass-card rounded-xl p-4 hover:scale-[1.01] transition-transform duration-200 flex items-start justify-between gap-3">
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-white text-sm sm:text-base leading-tight">{drink.name}</h4>
        <p className="text-nana-cream/60 text-xs sm:text-sm mt-0.5">{drink.desc}</p>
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
              <DrinkCard key={item.name} drink={item} accentColor={accentColor} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DrinksMenu() {
  const { t } = useLanguage();

  const beerCategories: DrinkCategory[] = [
    {
      name: 'Draft Beer',
      color: 'bg-nana-yellow',
      items: [
        { name: 'Natakhtari Lager', desc: 'Georgian classic, crisp & light', price: '5 GEL' },
        { name: 'Kazbegi', desc: 'Georgian premium lager', price: '6 GEL' },
        { name: 'Heineken', desc: 'International pale lager', price: '7 GEL' },
        { name: 'Corona', desc: 'Mexican lager with lime', price: '8 GEL' },
      ],
    },
    {
      name: 'Bottled Beer',
      color: 'bg-nana-orange',
      items: [
        { name: 'Budweiser', desc: 'American lager', price: '6 GEL' },
        { name: 'Stella Artois', desc: 'Belgian pilsner', price: '7 GEL' },
        { name: 'Paulaner Hefeweizen', desc: 'German wheat beer', price: '9 GEL' },
        { name: 'Guinness', desc: 'Irish dry stout', price: '10 GEL' },
      ],
    },
    {
      name: 'Craft',
      color: 'bg-nana-green',
      items: [
        { name: 'Seasonal rotation', desc: 'Ask your bartender', price: '8-12 GEL' },
      ],
    },
  ];

  const whiskyCategories: DrinkCategory[] = [
    {
      name: 'Scotch',
      color: 'bg-nana-yellow',
      items: [
        { name: 'Johnnie Walker Red Label', desc: 'Blended, smoky & spicy', price: '12 GEL' },
        { name: 'Johnnie Walker Black 12yr', desc: 'Rich, complex', price: '18 GEL' },
        { name: 'Chivas Regal 12yr', desc: 'Honeyed, fruity', price: '16 GEL' },
        { name: 'Macallan 12yr Double Cask', desc: 'Sherry & bourbon oak', price: '25 GEL' },
        { name: 'Lagavulin 16yr', desc: 'Intense peat & smoke', price: '30 GEL' },
      ],
    },
    {
      name: 'Irish',
      color: 'bg-nana-green',
      items: [
        { name: 'Jameson', desc: 'Smooth, floral', price: '10 GEL' },
        { name: 'Tullamore D.E.W.', desc: 'Mild, sweet', price: '11 GEL' },
      ],
    },
    {
      name: 'Bourbon',
      color: 'bg-nana-orange',
      items: [
        { name: "Jack Daniel's", desc: 'Charcoal mellowed, bold', price: '12 GEL' },
        { name: 'Jim Beam', desc: 'Classic bourbon, vanilla & oak', price: '10 GEL' },
        { name: 'Bulleit Bourbon', desc: 'High rye, spicy finish', price: '14 GEL' },
      ],
    },
    {
      name: 'Japanese',
      color: 'bg-nana-pink',
      items: [
        { name: 'Suntory Toki', desc: 'Light, sweet, citrus', price: '16 GEL' },
      ],
    },
  ];

  const vodkaCategories: DrinkCategory[] = [
    {
      name: 'Vodka',
      color: 'bg-nana-yellow',
      items: [
        { name: 'Grey Goose', desc: 'French premium, silky smooth', price: '14 GEL' },
        { name: 'Belvedere', desc: 'Polish rye, clean & crisp', price: '13 GEL' },
        { name: 'Absolut', desc: 'Swedish, clean & versatile', price: '8 GEL' },
        { name: 'Stolichnaya', desc: 'Russian classic, smooth', price: '7 GEL' },
        { name: 'Smirnoff', desc: 'Reliable, neutral', price: '6 GEL' },
        { name: 'Zubrowka', desc: 'Polish bison grass, herbal', price: '9 GEL' },
        { name: 'Nemiroff', desc: 'Ukrainian, honey & pepper', price: '8 GEL' },
      ],
    },
  ];

  const mixedCategories: DrinkCategory[] = [
    {
      name: 'Vodka Mixers',
      color: 'bg-nana-yellow',
      items: [
        { name: 'Vodka Lemon', desc: 'Vodka + fresh lemon + soda', price: '8 GEL' },
        { name: 'Vodka Orange', desc: 'Vodka + fresh orange juice', price: '8 GEL' },
        { name: 'Vodka Cranberry', desc: 'Vodka + cranberry juice', price: '8 GEL' },
        { name: 'Vodka Red Bull', desc: 'Vodka + Red Bull', price: '10 GEL' },
        { name: 'Black Russian', desc: 'Vodka + coffee liqueur', price: '10 GEL' },
      ],
    },
    {
      name: 'Whisky Mixers',
      color: 'bg-nana-orange',
      items: [
        { name: 'Whisky Cola', desc: 'Whisky + Coca-Cola', price: '9 GEL' },
        { name: 'Whisky Ginger', desc: 'Whisky + ginger ale', price: '9 GEL' },
        { name: 'Whisky Sour Mix', desc: 'Whisky + lemon + sugar', price: '10 GEL' },
      ],
    },
    {
      name: 'Rum Mixers',
      color: 'bg-nana-green',
      items: [
        { name: 'Rum Cola', desc: 'White rum + Coca-Cola + lime', price: '8 GEL' },
        { name: 'Rum Pineapple', desc: 'White rum + pineapple juice', price: '8 GEL' },
      ],
    },
    {
      name: 'Gin Mixers',
      color: 'bg-nana-pink',
      items: [
        { name: 'Gin Tonic', desc: 'Gin + tonic water + lime', price: '9 GEL' },
        { name: 'Gin Cucumber', desc: 'Gin + tonic + cucumber', price: '10 GEL' },
      ],
    },
    {
      name: 'Other',
      color: 'bg-nana-red',
      items: [
        { name: 'Tequila Sunrise', desc: 'Tequila + orange + grenadine', price: '10 GEL' },
        { name: 'Aperol Spritz', desc: 'Aperol + prosecco + soda', price: '12 GEL' },
        { name: 'Campari Orange', desc: 'Campari + orange juice', price: '10 GEL' },
      ],
    },
  ];

  const wineCategories: DrinkCategory[] = [
    {
      name: `Georgian Wine (${t.drinks.perGlass})`,
      color: 'bg-nana-red',
      items: [
        { name: 'Saperavi (Red)', desc: 'Full-bodied, dark fruit', price: '8 GEL' },
        { name: 'Rkatsiteli (White)', desc: 'Crisp, stone fruit', price: '7 GEL' },
        { name: 'Kindzmarauli (Red semi-sweet)', desc: 'Smooth, berry', price: '9 GEL' },
        { name: 'Tsinandali (White dry)', desc: 'Elegant, citrus & floral', price: '8 GEL' },
      ],
    },
    {
      name: `Georgian Wine (${t.drinks.perBottle})`,
      color: 'bg-nana-yellow',
      items: [
        { name: 'Saperavi', desc: 'Full-bodied Georgian red', price: '30-45 GEL' },
        { name: 'Kindzmarauli', desc: 'Semi-sweet red', price: '35-50 GEL' },
        { name: 'Tsinandali', desc: 'Dry white, crisp', price: '30-40 GEL' },
        { name: 'Mukuzani', desc: 'Aged red, bold & complex', price: '40-55 GEL' },
      ],
    },
    {
      name: `International (${t.drinks.perBottle})`,
      color: 'bg-nana-orange',
      items: [
        { name: 'House Red', desc: 'Imported red blend', price: '25 GEL' },
        { name: 'House White', desc: 'Imported white blend', price: '25 GEL' },
        { name: 'Pinot Grigio', desc: 'Light Italian white', price: '35 GEL' },
        { name: 'Cabernet Sauvignon', desc: 'Bold Californian red', price: '40 GEL' },
      ],
    },
    {
      name: 'Prosecco & Sparkling',
      color: 'bg-nana-green',
      items: [
        { name: `Prosecco (${t.drinks.perGlass})`, desc: 'Italian, fresh & bubbly', price: '10 GEL' },
        { name: `Prosecco (${t.drinks.perBottle})`, desc: 'Martini / Valdo', price: '40-55 GEL' },
        { name: `Champagne (${t.drinks.perGlass})`, desc: 'French elegance', price: '15 GEL' },
        { name: `Champagne (${t.drinks.perBottle})`, desc: 'Moët & Veuve', price: '120-180 GEL' },
      ],
    },
  ];

  const coffeeCategories: DrinkCategory[] = [
    {
      name: 'Coffee & More',
      color: 'bg-nana-orange',
      items: [
        { name: 'Espresso', desc: '', price: '4 GEL' },
        { name: 'Double Espresso', desc: '', price: '5 GEL' },
        { name: 'Cappuccino', desc: '', price: '5 GEL' },
        { name: 'Latte', desc: '', price: '6 GEL' },
        { name: 'Turkish Coffee', desc: '', price: '4 GEL' },
        { name: 'Tea', desc: 'Georgian herbal / English / Green', price: '3-4 GEL' },
        { name: 'Fresh Orange Juice', desc: '', price: '5 GEL' },
        { name: 'Fresh Pomegranate Juice', desc: '', price: '6 GEL' },
        { name: 'Coca-Cola / Fanta / Sprite', desc: '', price: '3 GEL' },
        { name: 'Red Bull', desc: '', price: '6 GEL' },
        { name: 'Water', desc: 'Still / Sparkling', price: '2 GEL' },
      ],
    },
  ];

  const tabs = [
    { value: 'beer', label: t.drinks.beer, icon: <Beer className="size-4" />, data: beerCategories, accent: 'text-nana-yellow' },
    { value: 'whisky', label: t.drinks.whisky, icon: <GlassWater className="size-4" />, data: whiskyCategories, accent: 'text-nana-gold' },
    { value: 'vodka', label: t.drinks.vodka, icon: <Martini className="size-4" />, data: vodkaCategories, accent: 'text-nana-cream' },
    { value: 'mixed', label: t.drinks.mixed, icon: <Sparkles className="size-4" />, data: mixedCategories, accent: 'text-nana-pink' },
    { value: 'wine', label: t.drinks.wine, icon: <Wine className="size-4" />, data: wineCategories, accent: 'text-nana-red' },
    { value: 'coffee', label: t.drinks.coffee, icon: <Coffee className="size-4" />, data: coffeeCategories, accent: 'text-nana-orange' },
  ];

  return (
    <section id="drinks" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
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
              <DrinkSection categories={tab.data} accentColor={tab.accent} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
