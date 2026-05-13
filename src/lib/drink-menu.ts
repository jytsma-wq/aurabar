import type { Language } from './translations';

export type DrinkTab = 'beer' | 'whisky' | 'vodka' | 'mixed' | 'wine' | 'coffee';

export interface DrinkItem {
  name: string;
  desc: string;
  price: string;
}

export interface DrinkCategory {
  name: string;
  color: string;
  items: DrinkItem[];
}

export type DrinkMenu = Record<DrinkTab, DrinkCategory[]>;

export const drinkMenus: Record<Language, DrinkMenu> = {
  en: {
    beer: [
      {
        name: 'Draft Beer',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Natakhtari Lager', desc: 'Georgian classic, crisp and light', price: '5 GEL' },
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
    ],
    whisky: [
      {
        name: 'Scotch',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Johnnie Walker Red Label', desc: 'Blended, smoky and spicy', price: '12 GEL' },
          { name: 'Johnnie Walker Black 12yr', desc: 'Rich and complex', price: '18 GEL' },
          { name: 'Chivas Regal 12yr', desc: 'Honeyed and fruity', price: '16 GEL' },
          { name: 'Macallan 12yr Double Cask', desc: 'Sherry and bourbon oak', price: '25 GEL' },
          { name: 'Lagavulin 16yr', desc: 'Intense peat and smoke', price: '30 GEL' },
        ],
      },
      {
        name: 'Irish',
        color: 'bg-nana-green',
        items: [
          { name: 'Jameson', desc: 'Smooth and floral', price: '10 GEL' },
          { name: 'Tullamore D.E.W.', desc: 'Mild and sweet', price: '11 GEL' },
        ],
      },
      {
        name: 'Bourbon',
        color: 'bg-nana-orange',
        items: [
          { name: "Jack Daniel's", desc: 'Charcoal mellowed and bold', price: '12 GEL' },
          { name: 'Jim Beam', desc: 'Classic bourbon, vanilla and oak', price: '10 GEL' },
          { name: 'Bulleit Bourbon', desc: 'High rye with a spicy finish', price: '14 GEL' },
        ],
      },
      {
        name: 'Japanese',
        color: 'bg-nana-pink',
        items: [
          { name: 'Suntory Toki', desc: 'Light, sweet and citrusy', price: '16 GEL' },
        ],
      },
    ],
    vodka: [
      {
        name: 'Vodka',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Grey Goose', desc: 'French premium, silky smooth', price: '14 GEL' },
          { name: 'Belvedere', desc: 'Polish rye, clean and crisp', price: '13 GEL' },
          { name: 'Absolut', desc: 'Swedish, clean and versatile', price: '8 GEL' },
          { name: 'Stolichnaya', desc: 'Classic and smooth', price: '7 GEL' },
          { name: 'Smirnoff', desc: 'Reliable and neutral', price: '6 GEL' },
          { name: 'Zubrowka', desc: 'Polish bison grass, herbal', price: '9 GEL' },
          { name: 'Nemiroff', desc: 'Honey and pepper notes', price: '8 GEL' },
        ],
      },
    ],
    mixed: [
      {
        name: 'Vodka Mixers',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Vodka Lemon', desc: 'Vodka, fresh lemon and soda', price: '8 GEL' },
          { name: 'Vodka Orange', desc: 'Vodka and fresh orange juice', price: '8 GEL' },
          { name: 'Vodka Cranberry', desc: 'Vodka and cranberry juice', price: '8 GEL' },
          { name: 'Vodka Red Bull', desc: 'Vodka and Red Bull', price: '10 GEL' },
          { name: 'Black Russian', desc: 'Vodka and coffee liqueur', price: '10 GEL' },
        ],
      },
      {
        name: 'Whisky Mixers',
        color: 'bg-nana-orange',
        items: [
          { name: 'Whisky Cola', desc: 'Whisky and Coca-Cola', price: '9 GEL' },
          { name: 'Whisky Ginger', desc: 'Whisky and ginger ale', price: '9 GEL' },
          { name: 'Whisky Sour Mix', desc: 'Whisky, lemon and sugar', price: '10 GEL' },
        ],
      },
      {
        name: 'Rum Mixers',
        color: 'bg-nana-green',
        items: [
          { name: 'Rum Cola', desc: 'White rum, Coca-Cola and lime', price: '8 GEL' },
          { name: 'Rum Pineapple', desc: 'White rum and pineapple juice', price: '8 GEL' },
        ],
      },
      {
        name: 'Gin Mixers',
        color: 'bg-nana-pink',
        items: [
          { name: 'Gin Tonic', desc: 'Gin, tonic water and lime', price: '9 GEL' },
          { name: 'Gin Cucumber', desc: 'Gin, tonic and cucumber', price: '10 GEL' },
        ],
      },
      {
        name: 'Other',
        color: 'bg-nana-red',
        items: [
          { name: 'Tequila Sunrise', desc: 'Tequila, orange and grenadine', price: '10 GEL' },
          { name: 'Aperol Spritz', desc: 'Aperol, prosecco and soda', price: '12 GEL' },
          { name: 'Campari Orange', desc: 'Campari and orange juice', price: '10 GEL' },
        ],
      },
    ],
    wine: [
      {
        name: 'Georgian Wine (per glass)',
        color: 'bg-nana-red',
        items: [
          { name: 'Saperavi (Red)', desc: 'Full-bodied, dark fruit', price: '8 GEL' },
          { name: 'Rkatsiteli (White)', desc: 'Crisp, stone fruit', price: '7 GEL' },
          { name: 'Kindzmarauli (Red semi-sweet)', desc: 'Smooth, berry notes', price: '9 GEL' },
          { name: 'Tsinandali (White dry)', desc: 'Elegant, citrus and floral', price: '8 GEL' },
        ],
      },
      {
        name: 'Georgian Wine (per bottle)',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Saperavi', desc: 'Full-bodied Georgian red', price: '30-45 GEL' },
          { name: 'Kindzmarauli', desc: 'Semi-sweet red', price: '35-50 GEL' },
          { name: 'Tsinandali', desc: 'Dry white, crisp', price: '30-40 GEL' },
          { name: 'Mukuzani', desc: 'Aged red, bold and complex', price: '40-55 GEL' },
        ],
      },
      {
        name: 'International (per bottle)',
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
          { name: 'Prosecco (per glass)', desc: 'Italian, fresh and bubbly', price: '10 GEL' },
          { name: 'Prosecco (per bottle)', desc: 'Martini / Valdo', price: '40-55 GEL' },
          { name: 'Champagne (per glass)', desc: 'French elegance', price: '15 GEL' },
          { name: 'Champagne (per bottle)', desc: 'Moet & Veuve', price: '120-180 GEL' },
        ],
      },
    ],
    coffee: [
      {
        name: 'Coffee & More',
        color: 'bg-nana-orange',
        items: [
          { name: 'Espresso', desc: '', price: '4 GEL' },
          { name: 'Double Espresso', desc: '', price: '5 GEL' },
          { name: 'Cappuccino', desc: '', price: '5 GEL' },
          { name: 'Latte', desc: '', price: '6 GEL' },
          { name: 'Turkish Coffee', desc: '', price: '4 GEL' },
          { name: 'Tea', desc: 'Georgian herbal, English or green', price: '3-4 GEL' },
          { name: 'Fresh Orange Juice', desc: '', price: '5 GEL' },
          { name: 'Fresh Pomegranate Juice', desc: '', price: '6 GEL' },
          { name: 'Coca-Cola / Fanta / Sprite', desc: '', price: '3 GEL' },
          { name: 'Red Bull', desc: '', price: '6 GEL' },
          { name: 'Water', desc: 'Still or sparkling', price: '2 GEL' },
        ],
      },
    ],
  },
  ka: {
    beer: [
      {
        name: 'ჩამოსასხმელი ლუდი',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Natakhtari Lager', desc: 'ქართული კლასიკა, ხრაშუნა და მსუბუქი', price: '5 GEL' },
          { name: 'Kazbegi', desc: 'ქართული პრემიუმ ლაგერი', price: '6 GEL' },
          { name: 'Heineken', desc: 'საერთაშორისო მსუბუქი ლაგერი', price: '7 GEL' },
          { name: 'Corona', desc: 'მექსიკური ლაგერი ლაიმით', price: '8 GEL' },
        ],
      },
      {
        name: 'ბოთლის ლუდი',
        color: 'bg-nana-orange',
        items: [
          { name: 'Budweiser', desc: 'ამერიკული ლაგერი', price: '6 GEL' },
          { name: 'Stella Artois', desc: 'ბელგიური პილსნერი', price: '7 GEL' },
          { name: 'Paulaner Hefeweizen', desc: 'გერმანული ხორბლის ლუდი', price: '9 GEL' },
          { name: 'Guinness', desc: 'ირლანდიური მშრალი სტაუტი', price: '10 GEL' },
        ],
      },
      {
        name: 'კრაფტი',
        color: 'bg-nana-green',
        items: [
          { name: 'სეზონური არჩევანი', desc: 'ჰკითხეთ ბარმენს', price: '8-12 GEL' },
        ],
      },
    ],
    whisky: [
      {
        name: 'შოტლანდიური',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Johnnie Walker Red Label', desc: 'ბლენდირებული, კვამლიანი და სანელებლიანი', price: '12 GEL' },
          { name: 'Johnnie Walker Black 12yr', desc: 'მდიდარი და კომპლექსური', price: '18 GEL' },
          { name: 'Chivas Regal 12yr', desc: 'თაფლოვანი და ხილის ტონებით', price: '16 GEL' },
          { name: 'Macallan 12yr Double Cask', desc: 'შერისა და ბურბონის მუხა', price: '25 GEL' },
          { name: 'Lagavulin 16yr', desc: 'ინტენსიური ტორფი და კვამლი', price: '30 GEL' },
        ],
      },
      {
        name: 'ირლანდიური',
        color: 'bg-nana-green',
        items: [
          { name: 'Jameson', desc: 'რბილი და ყვავილოვანი', price: '10 GEL' },
          { name: 'Tullamore D.E.W.', desc: 'მსუბუქი და ტკბილი', price: '11 GEL' },
        ],
      },
      {
        name: 'ბურბონი',
        color: 'bg-nana-orange',
        items: [
          { name: "Jack Daniel's", desc: 'ნახშირით დარბილებული და ძლიერი', price: '12 GEL' },
          { name: 'Jim Beam', desc: 'კლასიკური ბურბონი, ვანილი და მუხა', price: '10 GEL' },
          { name: 'Bulleit Bourbon', desc: 'მაღალი ჭვავის წილი და სანელებლიანი ფინიში', price: '14 GEL' },
        ],
      },
      {
        name: 'იაპონური',
        color: 'bg-nana-pink',
        items: [
          { name: 'Suntory Toki', desc: 'მსუბუქი, ტკბილი და ციტრუსოვანი', price: '16 GEL' },
        ],
      },
    ],
    vodka: [
      {
        name: 'არაყი',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Grey Goose', desc: 'ფრანგული პრემიუმი, აბრეშუმივით რბილი', price: '14 GEL' },
          { name: 'Belvedere', desc: 'პოლონური ჭვავი, სუფთა და ხრაშუნა', price: '13 GEL' },
          { name: 'Absolut', desc: 'შვედური, სუფთა და უნივერსალური', price: '8 GEL' },
          { name: 'Stolichnaya', desc: 'კლასიკური და რბილი', price: '7 GEL' },
          { name: 'Smirnoff', desc: 'სანდო და ნეიტრალური', price: '6 GEL' },
          { name: 'Zubrowka', desc: 'პოლონური ბისონის ბალახით, ბალახოვანი', price: '9 GEL' },
          { name: 'Nemiroff', desc: 'თაფლისა და წიწაკის ნოტები', price: '8 GEL' },
        ],
      },
    ],
    mixed: [
      {
        name: 'არაყის მიქსები',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Vodka Lemon', desc: 'არაყი, ახალი ლიმონი და სოდა', price: '8 GEL' },
          { name: 'Vodka Orange', desc: 'არაყი და ახალი ფორთოხლის წვენი', price: '8 GEL' },
          { name: 'Vodka Cranberry', desc: 'არაყი და მოცვის წვენი', price: '8 GEL' },
          { name: 'Vodka Red Bull', desc: 'არაყი და Red Bull', price: '10 GEL' },
          { name: 'Black Russian', desc: 'არაყი და ყავის ლიქიორი', price: '10 GEL' },
        ],
      },
      {
        name: 'ვისკის მიქსები',
        color: 'bg-nana-orange',
        items: [
          { name: 'Whisky Cola', desc: 'ვისკი და Coca-Cola', price: '9 GEL' },
          { name: 'Whisky Ginger', desc: 'ვისკი და ჯანჯაფილის ელი', price: '9 GEL' },
          { name: 'Whisky Sour Mix', desc: 'ვისკი, ლიმონი და შაქარი', price: '10 GEL' },
        ],
      },
      {
        name: 'რომის მიქსები',
        color: 'bg-nana-green',
        items: [
          { name: 'Rum Cola', desc: 'თეთრი რომი, Coca-Cola და ლაიმი', price: '8 GEL' },
          { name: 'Rum Pineapple', desc: 'თეთრი რომი და ანანასის წვენი', price: '8 GEL' },
        ],
      },
      {
        name: 'ჯინის მიქსები',
        color: 'bg-nana-pink',
        items: [
          { name: 'Gin Tonic', desc: 'ჯინი, ტონიკი და ლაიმი', price: '9 GEL' },
          { name: 'Gin Cucumber', desc: 'ჯინი, ტონიკი და კიტრი', price: '10 GEL' },
        ],
      },
      {
        name: 'სხვა',
        color: 'bg-nana-red',
        items: [
          { name: 'Tequila Sunrise', desc: 'ტეკილა, ფორთოხალი და გრენადინი', price: '10 GEL' },
          { name: 'Aperol Spritz', desc: 'Aperol, პროსეკო და სოდა', price: '12 GEL' },
          { name: 'Campari Orange', desc: 'Campari და ფორთოხლის წვენი', price: '10 GEL' },
        ],
      },
    ],
    wine: [
      {
        name: 'ქართული ღვინო (ჭიქით)',
        color: 'bg-nana-red',
        items: [
          { name: 'საფერავი (წითელი)', desc: 'სავსე სხეული, მუქი ხილი', price: '8 GEL' },
          { name: 'რქაწითელი (თეთრი)', desc: 'ხრაშუნა, კურკოვანი ხილი', price: '7 GEL' },
          { name: 'ქინძმარაული (წითელი ნახევრად ტკბილი)', desc: 'რბილი, კენკრის ნოტები', price: '9 GEL' },
          { name: 'წინანდალი (თეთრი მშრალი)', desc: 'ელეგანტური, ციტრუსი და ყვავილები', price: '8 GEL' },
        ],
      },
      {
        name: 'ქართული ღვინო (ბოთლით)',
        color: 'bg-nana-yellow',
        items: [
          { name: 'საფერავი', desc: 'სავსე სხეულის ქართული წითელი', price: '30-45 GEL' },
          { name: 'ქინძმარაული', desc: 'ნახევრად ტკბილი წითელი', price: '35-50 GEL' },
          { name: 'წინანდალი', desc: 'მშრალი თეთრი, ხრაშუნა', price: '30-40 GEL' },
          { name: 'მუკუზანი', desc: 'დაძველებული წითელი, ძლიერი და კომპლექსური', price: '40-55 GEL' },
        ],
      },
      {
        name: 'საერთაშორისო (ბოთლით)',
        color: 'bg-nana-orange',
        items: [
          { name: 'House Red', desc: 'იმპორტირებული წითელი ბლენდი', price: '25 GEL' },
          { name: 'House White', desc: 'იმპორტირებული თეთრი ბლენდი', price: '25 GEL' },
          { name: 'Pinot Grigio', desc: 'მსუბუქი იტალიური თეთრი', price: '35 GEL' },
          { name: 'Cabernet Sauvignon', desc: 'ძლიერი კალიფორნიული წითელი', price: '40 GEL' },
        ],
      },
      {
        name: 'პროსეკო და ცქრიალა',
        color: 'bg-nana-green',
        items: [
          { name: 'Prosecco (ჭიქით)', desc: 'იტალიური, ახალი და ბუშტუკებიანი', price: '10 GEL' },
          { name: 'Prosecco (ბოთლით)', desc: 'Martini / Valdo', price: '40-55 GEL' },
          { name: 'Champagne (ჭიქით)', desc: 'ფრანგული ელეგანტურობა', price: '15 GEL' },
          { name: 'Champagne (ბოთლით)', desc: 'Moet & Veuve', price: '120-180 GEL' },
        ],
      },
    ],
    coffee: [
      {
        name: 'ყავა და სხვა',
        color: 'bg-nana-orange',
        items: [
          { name: 'Espresso', desc: '', price: '4 GEL' },
          { name: 'Double Espresso', desc: '', price: '5 GEL' },
          { name: 'Cappuccino', desc: '', price: '5 GEL' },
          { name: 'Latte', desc: '', price: '6 GEL' },
          { name: 'Turkish Coffee', desc: '', price: '4 GEL' },
          { name: 'Tea', desc: 'ქართული ბალახეული, ინგლისური ან მწვანე', price: '3-4 GEL' },
          { name: 'Fresh Orange Juice', desc: '', price: '5 GEL' },
          { name: 'Fresh Pomegranate Juice', desc: '', price: '6 GEL' },
          { name: 'Coca-Cola / Fanta / Sprite', desc: '', price: '3 GEL' },
          { name: 'Red Bull', desc: '', price: '6 GEL' },
          { name: 'Water', desc: 'უგაზო ან გაზიანი', price: '2 GEL' },
        ],
      },
    ],
  },
  tr: {
    beer: [
      {
        name: 'Fici Bira',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Natakhtari Lager', desc: 'Gurcu klasigi, ferah ve hafif', price: '5 GEL' },
          { name: 'Kazbegi', desc: 'Gurcu premium lager', price: '6 GEL' },
          { name: 'Heineken', desc: 'Uluslararasi acik renk lager', price: '7 GEL' },
          { name: 'Corona', desc: 'Limonlu Meksika lageri', price: '8 GEL' },
        ],
      },
      {
        name: 'Siseli Bira',
        color: 'bg-nana-orange',
        items: [
          { name: 'Budweiser', desc: 'Amerikan lageri', price: '6 GEL' },
          { name: 'Stella Artois', desc: 'Belcika pilsneri', price: '7 GEL' },
          { name: 'Paulaner Hefeweizen', desc: 'Alman bugday birasi', price: '9 GEL' },
          { name: 'Guinness', desc: 'Irlanda dry stout', price: '10 GEL' },
        ],
      },
      {
        name: 'Craft',
        color: 'bg-nana-green',
        items: [
          { name: 'Sezonluk secim', desc: 'Barmene sorun', price: '8-12 GEL' },
        ],
      },
    ],
    whisky: [
      {
        name: 'Scotch',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Johnnie Walker Red Label', desc: 'Harman, isli ve baharatli', price: '12 GEL' },
          { name: 'Johnnie Walker Black 12yr', desc: 'Zengin ve kompleks', price: '18 GEL' },
          { name: 'Chivas Regal 12yr', desc: 'Balli ve meyvemsi', price: '16 GEL' },
          { name: 'Macallan 12yr Double Cask', desc: 'Sherry ve bourbon mesesi', price: '25 GEL' },
          { name: 'Lagavulin 16yr', desc: 'Yogun torf ve is', price: '30 GEL' },
        ],
      },
      {
        name: 'Irlanda',
        color: 'bg-nana-green',
        items: [
          { name: 'Jameson', desc: 'Yumusak ve ciceksi', price: '10 GEL' },
          { name: 'Tullamore D.E.W.', desc: 'Hafif ve tatli', price: '11 GEL' },
        ],
      },
      {
        name: 'Bourbon',
        color: 'bg-nana-orange',
        items: [
          { name: "Jack Daniel's", desc: 'Komurden suzulmus, guclu', price: '12 GEL' },
          { name: 'Jim Beam', desc: 'Klasik bourbon, vanilya ve mese', price: '10 GEL' },
          { name: 'Bulleit Bourbon', desc: 'Yuksek cavdar, baharatli bitis', price: '14 GEL' },
        ],
      },
      {
        name: 'Japon',
        color: 'bg-nana-pink',
        items: [
          { name: 'Suntory Toki', desc: 'Hafif, tatli ve narenciye notali', price: '16 GEL' },
        ],
      },
    ],
    vodka: [
      {
        name: 'Vodka',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Grey Goose', desc: 'Fransiz premium, ipeksi yumusak', price: '14 GEL' },
          { name: 'Belvedere', desc: 'Polonya cavdari, temiz ve ferah', price: '13 GEL' },
          { name: 'Absolut', desc: 'Isvec, temiz ve cok yonlu', price: '8 GEL' },
          { name: 'Stolichnaya', desc: 'Klasik ve yumusak', price: '7 GEL' },
          { name: 'Smirnoff', desc: 'Guvenilir ve notr', price: '6 GEL' },
          { name: 'Zubrowka', desc: 'Polonya bizon otu, bitkisel', price: '9 GEL' },
          { name: 'Nemiroff', desc: 'Bal ve biber notalari', price: '8 GEL' },
        ],
      },
    ],
    mixed: [
      {
        name: 'Vodka Karisimlari',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Vodka Lemon', desc: 'Vodka, taze limon ve soda', price: '8 GEL' },
          { name: 'Vodka Orange', desc: 'Vodka ve taze portakal suyu', price: '8 GEL' },
          { name: 'Vodka Cranberry', desc: 'Vodka ve cranberry suyu', price: '8 GEL' },
          { name: 'Vodka Red Bull', desc: 'Vodka ve Red Bull', price: '10 GEL' },
          { name: 'Black Russian', desc: 'Vodka ve kahve likoru', price: '10 GEL' },
        ],
      },
      {
        name: 'Viski Karisimlari',
        color: 'bg-nana-orange',
        items: [
          { name: 'Whisky Cola', desc: 'Viski ve Coca-Cola', price: '9 GEL' },
          { name: 'Whisky Ginger', desc: 'Viski ve zencefilli gazoz', price: '9 GEL' },
          { name: 'Whisky Sour Mix', desc: 'Viski, limon ve seker', price: '10 GEL' },
        ],
      },
      {
        name: 'Rom Karisimlari',
        color: 'bg-nana-green',
        items: [
          { name: 'Rum Cola', desc: 'Beyaz rom, Coca-Cola ve lime', price: '8 GEL' },
          { name: 'Rum Pineapple', desc: 'Beyaz rom ve ananas suyu', price: '8 GEL' },
        ],
      },
      {
        name: 'Cin Karisimlari',
        color: 'bg-nana-pink',
        items: [
          { name: 'Gin Tonic', desc: 'Cin, tonik ve lime', price: '9 GEL' },
          { name: 'Gin Cucumber', desc: 'Cin, tonik ve salatalik', price: '10 GEL' },
        ],
      },
      {
        name: 'Diger',
        color: 'bg-nana-red',
        items: [
          { name: 'Tequila Sunrise', desc: 'Tekila, portakal ve grenadin', price: '10 GEL' },
          { name: 'Aperol Spritz', desc: 'Aperol, prosecco ve soda', price: '12 GEL' },
          { name: 'Campari Orange', desc: 'Campari ve portakal suyu', price: '10 GEL' },
        ],
      },
    ],
    wine: [
      {
        name: 'Gurcu Sarabi (bardak)',
        color: 'bg-nana-red',
        items: [
          { name: 'Saperavi (Kirmizi)', desc: 'Dolgun govdeli, koyu meyve', price: '8 GEL' },
          { name: 'Rkatsiteli (Beyaz)', desc: 'Ferah, cekirdekli meyve', price: '7 GEL' },
          { name: 'Kindzmarauli (Yari tatli kirmizi)', desc: 'Yumusak, orman meyvesi', price: '9 GEL' },
          { name: 'Tsinandali (Sek beyaz)', desc: 'Zarif, narenciye ve ciceksi', price: '8 GEL' },
        ],
      },
      {
        name: 'Gurcu Sarabi (sise)',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Saperavi', desc: 'Dolgun govdeli Gurcu kirmizisi', price: '30-45 GEL' },
          { name: 'Kindzmarauli', desc: 'Yari tatli kirmizi', price: '35-50 GEL' },
          { name: 'Tsinandali', desc: 'Sek beyaz, ferah', price: '30-40 GEL' },
          { name: 'Mukuzani', desc: 'Yillanmis kirmizi, guclu ve kompleks', price: '40-55 GEL' },
        ],
      },
      {
        name: 'Uluslararasi (sise)',
        color: 'bg-nana-orange',
        items: [
          { name: 'House Red', desc: 'Ithal kirmizi kupaj', price: '25 GEL' },
          { name: 'House White', desc: 'Ithal beyaz kupaj', price: '25 GEL' },
          { name: 'Pinot Grigio', desc: 'Hafif Italyan beyazi', price: '35 GEL' },
          { name: 'Cabernet Sauvignon', desc: 'Guclu Kaliforniya kirmizisi', price: '40 GEL' },
        ],
      },
      {
        name: 'Prosecco ve Kopuklu',
        color: 'bg-nana-green',
        items: [
          { name: 'Prosecco (bardak)', desc: 'Italyan, taze ve kopuklu', price: '10 GEL' },
          { name: 'Prosecco (sise)', desc: 'Martini / Valdo', price: '40-55 GEL' },
          { name: 'Champagne (bardak)', desc: 'Fransiz zarafeti', price: '15 GEL' },
          { name: 'Champagne (sise)', desc: 'Moet & Veuve', price: '120-180 GEL' },
        ],
      },
    ],
    coffee: [
      {
        name: 'Kahve ve Diger',
        color: 'bg-nana-orange',
        items: [
          { name: 'Espresso', desc: '', price: '4 GEL' },
          { name: 'Double Espresso', desc: '', price: '5 GEL' },
          { name: 'Cappuccino', desc: '', price: '5 GEL' },
          { name: 'Latte', desc: '', price: '6 GEL' },
          { name: 'Turkish Coffee', desc: '', price: '4 GEL' },
          { name: 'Tea', desc: 'Gurcu bitki, Ingiliz veya yesil cay', price: '3-4 GEL' },
          { name: 'Fresh Orange Juice', desc: '', price: '5 GEL' },
          { name: 'Fresh Pomegranate Juice', desc: '', price: '6 GEL' },
          { name: 'Coca-Cola / Fanta / Sprite', desc: '', price: '3 GEL' },
          { name: 'Red Bull', desc: '', price: '6 GEL' },
          { name: 'Water', desc: 'Gazsiz veya gazli', price: '2 GEL' },
        ],
      },
    ],
  },
  ru: {
    beer: [
      {
        name: 'Разливное пиво',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Natakhtari Lager', desc: 'Грузинская классика, свежее и легкое', price: '5 GEL' },
          { name: 'Kazbegi', desc: 'Грузинский премиальный лагер', price: '6 GEL' },
          { name: 'Heineken', desc: 'Международный светлый лагер', price: '7 GEL' },
          { name: 'Corona', desc: 'Мексиканский лагер с лаймом', price: '8 GEL' },
        ],
      },
      {
        name: 'Бутылочное пиво',
        color: 'bg-nana-orange',
        items: [
          { name: 'Budweiser', desc: 'Американский лагер', price: '6 GEL' },
          { name: 'Stella Artois', desc: 'Бельгийский пилснер', price: '7 GEL' },
          { name: 'Paulaner Hefeweizen', desc: 'Немецкое пшеничное пиво', price: '9 GEL' },
          { name: 'Guinness', desc: 'Ирландский сухой стаут', price: '10 GEL' },
        ],
      },
      {
        name: 'Крафт',
        color: 'bg-nana-green',
        items: [
          { name: 'Сезонная ротация', desc: 'Спросите у бармена', price: '8-12 GEL' },
        ],
      },
    ],
    whisky: [
      {
        name: 'Шотландский',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Johnnie Walker Red Label', desc: 'Купажированный, дымный и пряный', price: '12 GEL' },
          { name: 'Johnnie Walker Black 12yr', desc: 'Насыщенный и сложный', price: '18 GEL' },
          { name: 'Chivas Regal 12yr', desc: 'Медовый и фруктовый', price: '16 GEL' },
          { name: 'Macallan 12yr Double Cask', desc: 'Хересная и бурбонная бочка', price: '25 GEL' },
          { name: 'Lagavulin 16yr', desc: 'Интенсивный торф и дым', price: '30 GEL' },
        ],
      },
      {
        name: 'Ирландский',
        color: 'bg-nana-green',
        items: [
          { name: 'Jameson', desc: 'Мягкий и цветочный', price: '10 GEL' },
          { name: 'Tullamore D.E.W.', desc: 'Легкий и сладкий', price: '11 GEL' },
        ],
      },
      {
        name: 'Бурбон',
        color: 'bg-nana-orange',
        items: [
          { name: "Jack Daniel's", desc: 'Смягченный углем, выразительный', price: '12 GEL' },
          { name: 'Jim Beam', desc: 'Классический бурбон, ваниль и дуб', price: '10 GEL' },
          { name: 'Bulleit Bourbon', desc: 'Высокая доля ржи, пряное послевкусие', price: '14 GEL' },
        ],
      },
      {
        name: 'Японский',
        color: 'bg-nana-pink',
        items: [
          { name: 'Suntory Toki', desc: 'Легкий, сладкий, цитрусовый', price: '16 GEL' },
        ],
      },
    ],
    vodka: [
      {
        name: 'Водка',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Grey Goose', desc: 'Французский премиум, шелковисто мягкая', price: '14 GEL' },
          { name: 'Belvedere', desc: 'Польская рожь, чистая и свежая', price: '13 GEL' },
          { name: 'Absolut', desc: 'Шведская, чистая и универсальная', price: '8 GEL' },
          { name: 'Stolichnaya', desc: 'Классическая и мягкая', price: '7 GEL' },
          { name: 'Smirnoff', desc: 'Надежная и нейтральная', price: '6 GEL' },
          { name: 'Zubrowka', desc: 'Польская зубровка, травяная', price: '9 GEL' },
          { name: 'Nemiroff', desc: 'Ноты меда и перца', price: '8 GEL' },
        ],
      },
    ],
    mixed: [
      {
        name: 'Миксы с водкой',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Vodka Lemon', desc: 'Водка, свежий лимон и содовая', price: '8 GEL' },
          { name: 'Vodka Orange', desc: 'Водка и свежий апельсиновый сок', price: '8 GEL' },
          { name: 'Vodka Cranberry', desc: 'Водка и клюквенный сок', price: '8 GEL' },
          { name: 'Vodka Red Bull', desc: 'Водка и Red Bull', price: '10 GEL' },
          { name: 'Black Russian', desc: 'Водка и кофейный ликер', price: '10 GEL' },
        ],
      },
      {
        name: 'Миксы с виски',
        color: 'bg-nana-orange',
        items: [
          { name: 'Whisky Cola', desc: 'Виски и Coca-Cola', price: '9 GEL' },
          { name: 'Whisky Ginger', desc: 'Виски и имбирный эль', price: '9 GEL' },
          { name: 'Whisky Sour Mix', desc: 'Виски, лимон и сахар', price: '10 GEL' },
        ],
      },
      {
        name: 'Миксы с ромом',
        color: 'bg-nana-green',
        items: [
          { name: 'Rum Cola', desc: 'Белый ром, Coca-Cola и лайм', price: '8 GEL' },
          { name: 'Rum Pineapple', desc: 'Белый ром и ананасовый сок', price: '8 GEL' },
        ],
      },
      {
        name: 'Миксы с джином',
        color: 'bg-nana-pink',
        items: [
          { name: 'Gin Tonic', desc: 'Джин, тоник и лайм', price: '9 GEL' },
          { name: 'Gin Cucumber', desc: 'Джин, тоник и огурец', price: '10 GEL' },
        ],
      },
      {
        name: 'Другое',
        color: 'bg-nana-red',
        items: [
          { name: 'Tequila Sunrise', desc: 'Текила, апельсин и гренадин', price: '10 GEL' },
          { name: 'Aperol Spritz', desc: 'Aperol, просекко и содовая', price: '12 GEL' },
          { name: 'Campari Orange', desc: 'Campari и апельсиновый сок', price: '10 GEL' },
        ],
      },
    ],
    wine: [
      {
        name: 'Грузинское вино (бокал)',
        color: 'bg-nana-red',
        items: [
          { name: 'Саперави (красное)', desc: 'Полнотелое, темные фрукты', price: '8 GEL' },
          { name: 'Ркацители (белое)', desc: 'Свежее, косточковые фрукты', price: '7 GEL' },
          { name: 'Киндзмараули (красное полусладкое)', desc: 'Мягкое, ягодные ноты', price: '9 GEL' },
          { name: 'Цинандали (белое сухое)', desc: 'Элегантное, цитрус и цветы', price: '8 GEL' },
        ],
      },
      {
        name: 'Грузинское вино (бутылка)',
        color: 'bg-nana-yellow',
        items: [
          { name: 'Саперави', desc: 'Полнотелое грузинское красное', price: '30-45 GEL' },
          { name: 'Киндзмараули', desc: 'Полусладкое красное', price: '35-50 GEL' },
          { name: 'Цинандали', desc: 'Сухое белое, свежее', price: '30-40 GEL' },
          { name: 'Мукузани', desc: 'Выдержанное красное, яркое и сложное', price: '40-55 GEL' },
        ],
      },
      {
        name: 'Международное (бутылка)',
        color: 'bg-nana-orange',
        items: [
          { name: 'House Red', desc: 'Импортный красный купаж', price: '25 GEL' },
          { name: 'House White', desc: 'Импортный белый купаж', price: '25 GEL' },
          { name: 'Pinot Grigio', desc: 'Легкое итальянское белое', price: '35 GEL' },
          { name: 'Cabernet Sauvignon', desc: 'Насыщенное калифорнийское красное', price: '40 GEL' },
        ],
      },
      {
        name: 'Просекко и игристое',
        color: 'bg-nana-green',
        items: [
          { name: 'Prosecco (бокал)', desc: 'Итальянское, свежее и игристое', price: '10 GEL' },
          { name: 'Prosecco (бутылка)', desc: 'Martini / Valdo', price: '40-55 GEL' },
          { name: 'Champagne (бокал)', desc: 'Французская элегантность', price: '15 GEL' },
          { name: 'Champagne (бутылка)', desc: 'Moet & Veuve', price: '120-180 GEL' },
        ],
      },
    ],
    coffee: [
      {
        name: 'Кофе и другое',
        color: 'bg-nana-orange',
        items: [
          { name: 'Espresso', desc: '', price: '4 GEL' },
          { name: 'Double Espresso', desc: '', price: '5 GEL' },
          { name: 'Cappuccino', desc: '', price: '5 GEL' },
          { name: 'Latte', desc: '', price: '6 GEL' },
          { name: 'Turkish Coffee', desc: '', price: '4 GEL' },
          { name: 'Tea', desc: 'Грузинский травяной, английский или зеленый', price: '3-4 GEL' },
          { name: 'Fresh Orange Juice', desc: '', price: '5 GEL' },
          { name: 'Fresh Pomegranate Juice', desc: '', price: '6 GEL' },
          { name: 'Coca-Cola / Fanta / Sprite', desc: '', price: '3 GEL' },
          { name: 'Red Bull', desc: '', price: '6 GEL' },
          { name: 'Water', desc: 'Негазированная или газированная', price: '2 GEL' },
        ],
      },
    ],
  },
};
