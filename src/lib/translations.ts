export type Language = "en" | "ka" | "tr" | "ru";

export const languages: Language[] = ["en", "ka", "tr", "ru"];

export const languageNames: Record<Language, string> = {
  en: "English",
  ka: "ქართული",
  tr: "Türkçe",
  ru: "Русский",
};

export const languageFlags: Record<Language, string> = {
  en: "🇬🇧",
  ka: "🇬🇪",
  tr: "🇹🇷",
  ru: "🇷🇺",
};

interface EventTranslation {
  short: string;
  name: string;
  desc: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  nav: {
    about: string;
    drinks: string;
    events: string;
    gallery: string;
    location: string;
    callNow: string;
    menu: string;
    language: string;
    close: string;
  };
  hero: {
    location: string;
    title: string;
    subtitle: string;
    tagline: string;
    ctaCall: string;
    ctaDrinks: string;
    scrollToAbout: string;
  };
  about: {
    heading: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    ladies: string;
    ladiesDesc: string;
    tables: string;
    tablesDesc: string;
    welcome: string;
    welcomeDesc: string;
    social: string;
  };
  drinks: {
    heading: string;
    beer: string;
    whisky: string;
    vodka: string;
    mixed: string;
    wine: string;
    coffee: string;
    perGlass: string;
    perBottle: string;
  };
  events: {
    heading: string;
    mon: EventTranslation;
    tue: EventTranslation;
    wed: EventTranslation;
    thu: EventTranslation;
    fri: EventTranslation;
    sat: EventTranslation;
    sun: EventTranslation;
  };
  gallery: {
    heading: string;
    view: string;
    images: string[];
  };
  location: {
    heading: string;
    address: string;
    addressValue: string;
    hours: string;
    hoursValue: string;
    phone: string;
    callOrWhatsapp: string;
    noReservation: string;
    mapTitle: string;
  };
  footer: {
    rights: string;
    madeWith: string;
  };
  whatsapp: {
    message: string;
    ariaLabel: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    meta: {
      title: "Aura Bar | Intimate Gentlemen's Bar in Batumi Old Town",
      description:
        "Aura Bar is an intimate gentlemen's bar in Batumi Old Town, with charming company, cozy tables, good drinks, music and dancing until late.",
      keywords:
        "Aura Bar Batumi, gentlemen's bar Batumi, Batumi nightlife, bar in Batumi Old Town, ladies bar Batumi, dancing in Batumi",
    },
    nav: {
      about: "About",
      drinks: "Drinks",
      events: "Events",
      gallery: "Gallery",
      location: "Location",
      callNow: "Call Now",
      menu: "Menu",
      language: "Language",
      close: "Close",
    },
    hero: {
      location: "Batumi Old Town",
      title: "AURA BAR",
      subtitle: "Where Men Come for the Company",
      tagline: "Cozy tables • Charming company • Good drinks • Open until late",
      ctaCall: "Call Us",
      ctaDrinks: "See the Drinks",
      scrollToAbout: "Discover Aura Bar",
    },
    about: {
      heading: "The Aura Experience",
      subtitle: "Where every gentleman feels welcome",
      paragraph1:
        "Aura Bar is not a large, noisy venue. It is a small, intimate bar in the heart of Batumi Old Town, where men come to enjoy the company of charming ladies. Nana and her team are here every evening to talk, share a drink and make your night memorable.",
      paragraph2:
        "You will not find a huge dance floor or a crowded standing area here. Instead, you can relax at a cozy table with the ladies, enjoy good music, sip your favourite drink and let the evening unfold. Personal, warm and unmistakably Aura.",
      paragraph3: "Small bar. Charming ladies. Memorable nights.",
      ladies: "Charming Ladies",
      ladiesDesc: "Nana and her team give every guest personal attention",
      tables: "Cozy Tables",
      tablesDesc: "Relax with the ladies at a comfortable table, away from the crowd",
      welcome: "A Warm Welcome",
      welcomeDesc: "Every gentleman is welcomed like a friend from the moment he arrives",
      social: "Follow Aura Bar",
    },
    drinks: {
      heading: "Drinks Menu",
      beer: "Beer",
      whisky: "Whisky",
      vodka: "Vodka",
      mixed: "Mixed Drinks",
      wine: "Wine & Sparkling",
      coffee: "Coffee & More",
      perGlass: "per glass",
      perBottle: "per bottle",
    },
    events: {
      heading: "Every Night Has Its Own Mood",
      mon: { short: "MON", name: "Chill & Chat", desc: "Acoustic music, a cozy atmosphere and good conversation with the ladies" },
      tue: { short: "TUE", name: "Ladies' Night", desc: "Complimentary shots for the ladies and pop hits all night" },
      wed: { short: "WED", name: "Karaoke Night", desc: "Sing your heart out — no judgment here" },
      thu: { short: "THU", name: "Throwback Thursday", desc: "Hits from the 80s, 90s and 2000s — pure nostalgia" },
      fri: { short: "FRI", name: "Dance Floor Friday", desc: "DJ on, lights down and the music turned up" },
      sat: { short: "SAT", name: "The Main Event", desc: "Full party mode and dancing until dawn" },
      sun: { short: "SUN", name: "Sunday Sessions", desc: "Live music, wine and an easy evening together" },
    },
    gallery: {
      heading: "The Atmosphere",
      view: "Enlarge",
      images: [
        "Whisky selection",
        "Beer on tap",
        "Wine glasses",
        "Dancing late into the night",
        "Aura Bar counter",
        "Aura Bar from the street",
        "Prosecco celebration",
        "Flowers and interior details",
      ],
    },
    location: {
      heading: "Visit Us",
      address: "Address",
      addressValue: "Batumi Old Town, Batumi, Georgia",
      hours: "Opening Hours",
      hoursValue: "Every evening from 8 PM until late",
      phone: "Phone / WhatsApp",
      callOrWhatsapp: "Call or Message Us on WhatsApp",
      noReservation: "No reservation is needed — simply come by",
      mapTitle: "Map showing Aura Bar in Batumi Old Town",
    },
    footer: {
      rights: "© 2026 Aura Bar Batumi",
      madeWith: "Made with ❤️",
    },
    whatsapp: {
      message: "Hi Nana! I would like to visit Aura Bar tonight.",
      ariaLabel: "Message Aura Bar on WhatsApp",
    },
  },
  ka: {
    meta: {
      title: "Aura Bar | ჯენტლმენთა ბარი ბათუმის ძველ ქალაქში",
      description:
        "Aura Bar — მყუდრო და ინტიმური ჯენტლმენთა ბარი ბათუმის ძველ ქალაქში: მომხიბვლელი ქალბატონები, კომფორტული მაგიდები, კარგი სასმელები, მუსიკა და ცეკვა გვიანობამდე.",
      keywords:
        "Aura Bar ბათუმი, ჯენტლმენთა ბარი ბათუმში, ბათუმის ღამის ცხოვრება, ბარი ბათუმის ძველ ქალაქში, ბარი ქალბატონებთან ერთად, ცეკვა ბათუმში",
    },
    nav: {
      about: "ჩვენ შესახებ",
      drinks: "სასმელები",
      events: "პროგრამა",
      gallery: "გალერეა",
      location: "მისამართი",
      callNow: "დარეკვა",
      menu: "მენიუ",
      language: "ენა",
      close: "დახურვა",
    },
    hero: {
      location: "ძველი ბათუმი",
      title: "AURA BAR",
      subtitle: "ადგილი, სადაც მამაკაცები სასიამოვნო კომპანიას ირჩევენ",
      tagline: "მყუდრო მაგიდები • მომხიბვლელი კომპანია • კარგი სასმელები • გართობა გვიანობამდე",
      ctaCall: "დაგვირეკეთ",
      ctaDrinks: "ნახეთ სასმელები",
      scrollToAbout: "გაიცანით Aura Bar",
    },
    about: {
      heading: "Aura-ს ატმოსფერო",
      subtitle: "ადგილი, სადაც ყველა სტუმარი განსაკუთრებულად გრძნობს თავს",
      paragraph1:
        "Aura Bar დიდი და ხმაურიანი ბარი არ არის. ეს არის პატარა, მყუდრო ადგილი ბათუმის ძველი ქალაქის გულში, სადაც მამაკაცები ქალბატონების სასიამოვნო კომპანიას პოულობენ. ნანა და მისი გუნდი ყოველ საღამოს გმასპინძლობენ, დაგელაპარაკებიან, თქვენთან ერთად დალევენ და თქვენს საღამოს დასამახსოვრებელს გახდიან.",
      paragraph2:
        "აქ ვერ ნახავთ დიდ საცეკვაო მოედანს ან ფეხზე მდგომ ბრბოს. ამის ნაცვლად, შეგიძლიათ ქალბატონებთან ერთად მყუდრო მაგიდასთან დაჯდეთ, კარგ მუსიკას მოუსმინოთ, საყვარელი სასმელი მიირთვათ და მშვიდად გაერთოთ. ეს არის პირადი, თბილი და ნამდვილი Aura.",
      paragraph3: "პატარა ბარი. მომხიბვლელი ქალბატონები. დაუვიწყარი საღამოები.",
      ladies: "მომხიბვლელი ქალბატონები",
      ladiesDesc: "ნანა და მისი გუნდი თითოეულ სტუმარს განსაკუთრებულ ყურადღებას აქცევენ",
      tables: "მყუდრო მაგიდები",
      tablesDesc: "დაისვენეთ ქალბატონებთან ერთად კომფორტულ მაგიდასთან, ხმაურიანი ბრბოს გარეშე",
      welcome: "თბილი დახვედრა",
      welcomeDesc: "შემოსვლისთანავე ყველა სტუმარს მეგობრულად ვხვდებით",
      social: "გამოგვყევით სოციალურ ქსელებში",
    },
    drinks: {
      heading: "სასმელების მენიუ",
      beer: "ლუდი",
      whisky: "ვისკი",
      vodka: "არაყი",
      mixed: "შერეული სასმელები",
      wine: "ღვინო და ცქრიალა ღვინო",
      coffee: "ყავა და სხვა",
      perGlass: "ერთი ჭიქა",
      perBottle: "ერთი ბოთლი",
    },
    events: {
      heading: "ყოველი საღამო განსაკუთრებულია",
      mon: { short: "ორშ", name: "მშვიდი საუბარი", desc: "აკუსტიკური მუსიკა, მყუდრო გარემო და სასიამოვნო საუბარი ქალბატონებთან" },
      tue: { short: "სამშ", name: "ქალბატონების საღამო", desc: "უფასო შოთები ქალბატონებისთვის და პოპ-ჰიტები მთელი საღამო" },
      wed: { short: "ოთხ", name: "კარაოკეს საღამო", desc: "იმღერეთ გულით — აქ არავინ განგსჯით" },
      thu: { short: "ხუთ", name: "ნოსტალგიის ხუთშაბათი", desc: "80-იანი, 90-იანი და 2000-იანი წლების ჰიტები" },
      fri: { short: "პარ", name: "საცეკვაო პარასკევი", desc: "DJ, ჩამქრალი განათება და ხმამაღალი მუსიკა" },
      sat: { short: "შაბ", name: "მთავარი საღამო", desc: "სრული წვეულების რეჟიმი და ცეკვა გათენებამდე" },
      sun: { short: "კვი", name: "კვირის სესიები", desc: "ცოცხალი მუსიკა, ღვინო და მშვიდი დასვენება ერთად" },
    },
    gallery: {
      heading: "ატმოსფერო",
      view: "გადიდება",
      images: [
        "ვისკის არჩევანი",
        "ჩამოსასხმელი ლუდი",
        "ღვინის ჭიქები",
        "ცეკვა გვიან ღამემდე",
        "Aura Bar-ის დახლი",
        "Aura Bar ქუჩიდან",
        "პროსეკოთი ზეიმი",
        "ყვავილები და ინტერიერის დეტალები",
      ],
    },
    location: {
      heading: "გვესტუმრეთ",
      address: "მისამართი",
      addressValue: "ძველი ბათუმი, ბათუმი, საქართველო",
      hours: "სამუშაო საათები",
      hoursValue: "ყოველ საღამოს 20:00-დან გვიანობამდე",
      phone: "ტელეფონი / WhatsApp",
      callOrWhatsapp: "დაგვირეკეთ ან მოგვწერეთ WhatsApp-ზე",
      noReservation: "ჯავშანი საჭირო არ არის — უბრალოდ გვესტუმრეთ",
      mapTitle: "რუკა — Aura Bar ძველ ბათუმში",
    },
    footer: {
      rights: "© 2026 Aura Bar ბათუმი",
      madeWith: "შექმნილია სიყვარულით ❤️",
    },
    whatsapp: {
      message: "გამარჯობა, ნანა! დღეს საღამოს Aura Bar-ში მოსვლა მსურს.",
      ariaLabel: "მოგვწერეთ WhatsApp-ზე",
    },
  },
  tr: {
    meta: {
      title: "Aura Bar | Batum Eski Şehir'de Samimi Bir Centilmenler Barı",
      description:
        "Aura Bar, Batum Eski Şehir'de samimi bir centilmenler barıdır: hoş sohbet, rahat masalar, iyi içkiler, müzik ve gece geç saatlere kadar dans.",
      keywords:
        "Aura Bar Batum, Batum centilmenler barı, Batum gece hayatı, Batum Eski Şehir barı, Batum bayanlar barı, Batum'da dans",
    },
    nav: {
      about: "Hakkımızda",
      drinks: "İçkiler",
      events: "Program",
      gallery: "Galeri",
      location: "Konum",
      callNow: "Şimdi Ara",
      menu: "Menü",
      language: "Dil",
      close: "Kapat",
    },
    hero: {
      location: "Batum Eski Şehir",
      title: "AURA BAR",
      subtitle: "Erkeklerin Hoş Bir Sohbet İçin Geldiği Yer",
      tagline: "Rahat masalar • Hoş sohbet • İyi içkiler • Gece geç saatlere kadar eğlence",
      ctaCall: "Bizi Ara",
      ctaDrinks: "İçkileri Gör",
      scrollToAbout: "Aura Bar'ı keşfedin",
    },
    about: {
      heading: "Aura Deneyimi",
      subtitle: "Her centilmenin kendini özel hissettiği yer",
      paragraph1:
        "Aura Bar büyük ve gürültülü bir mekân değildir. Batum Eski Şehir'in kalbinde, erkeklerin hoş bir kadın sohbetinin tadını çıkarmak için geldiği küçük ve samimi bir bardır. Nana ve ekibi her akşam sohbet etmek, birlikte bir içki içmek ve gecenizi unutulmaz kılmak için burada.",
      paragraph2:
        "Burada büyük bir dans pisti ya da ayakta bekleyen kalabalıklar yoktur. Bunun yerine hanımlarla rahat bir masada oturabilir, güzel müzik dinleyebilir, sevdiğiniz içkiyi yudumlayabilir ve gecenin keyfini çıkarabilirsiniz. Kişisel, sıcak ve tam anlamıyla Aura.",
      paragraph3: "Küçük bar. Hoş hanımlar. Unutulmaz geceler.",
      ladies: "Hoş Hanımlar",
      ladiesDesc: "Nana ve ekibi her konuğa özel ilgi gösterir",
      tables: "Rahat Masalar",
      tablesDesc: "Kalabalıktan uzakta, hanımlarla rahat bir masada oturun",
      welcome: "Sıcak Karşılama",
      welcomeDesc: "Her centilmen kapıdan girdiği anda bir dost gibi karşılanır",
      social: "Aura Bar'ı Takip Edin",
    },
    drinks: {
      heading: "İçki Menüsü",
      beer: "Bira",
      whisky: "Viski",
      vodka: "Votka",
      mixed: "Karışık İçkiler",
      wine: "Şarap ve Köpüklü Şarap",
      coffee: "Kahve ve Diğerleri",
      perGlass: "kadeh",
      perBottle: "şişe",
    },
    events: {
      heading: "Her Gecenin Ayrı Bir Havası Var",
      mon: { short: "PZT", name: "Sakin Sohbet", desc: "Akustik müzik, sıcak bir atmosfer ve hanımlarla keyifli sohbet" },
      tue: { short: "SAL", name: "Hanımlar Gecesi", desc: "Hanımlara ikram shotlar ve gece boyunca pop hitleri" },
      wed: { short: "ÇAR", name: "Karaoke Gecesi", desc: "İçinizden geldiği gibi söyleyin — burada yargı yok" },
      thu: { short: "PER", name: "Nostalji Perşembesi", desc: "80'ler, 90'lar ve 2000'lerin hitleri" },
      fri: { short: "CUM", name: "Danslı Cuma", desc: "DJ kabinde, ışıklar loş ve müzik yüksek" },
      sat: { short: "CMT", name: "Büyük Gece", desc: "Tam parti havası ve gün doğana kadar dans" },
      sun: { short: "PAZ", name: "Pazar Buluşması", desc: "Canlı müzik, şarap ve birlikte keyifli bir akşam" },
    },
    gallery: {
      heading: "Atmosfer",
      view: "Büyüt",
      images: [
        "Viski seçkisi",
        "Fıçı bira",
        "Şarap kadehleri",
        "Gece geç saatlere kadar dans",
        "Aura Bar tezgâhı",
        "Aura Bar'ın sokaktan görünümü",
        "Prosecco kutlaması",
        "Çiçekler ve iç mekân detayları",
      ],
    },
    location: {
      heading: "Bizi Ziyaret Edin",
      address: "Adres",
      addressValue: "Batum Eski Şehir, Batum, Gürcistan",
      hours: "Çalışma Saatleri",
      hoursValue: "Her akşam 20.00'den geç saatlere kadar",
      phone: "Telefon / WhatsApp",
      callOrWhatsapp: "Bizi Arayın veya WhatsApp'tan Yazın",
      noReservation: "Rezervasyon gerekmez — uğramanız yeterli",
      mapTitle: "Batum Eski Şehir'deki Aura Bar'ın haritası",
    },
    footer: {
      rights: "© 2026 Aura Bar Batum",
      madeWith: "Sevgiyle hazırlandı ❤️",
    },
    whatsapp: {
      message: "Merhaba Nana! Bu akşam Aura Bar'a gelmek istiyorum.",
      ariaLabel: "Aura Bar'a WhatsApp'tan yazın",
    },
  },
  ru: {
    meta: {
      title: "Aura Bar | Уютный джентльмен-бар в Старом Батуми",
      description:
        "Aura Bar — уютный джентльмен-бар в Старом Батуми: приятная компания, удобные столики, хорошие напитки, музыка и танцы до поздней ночи.",
      keywords:
        "Aura Bar Батуми, джентльмен-бар Батуми, ночная жизнь Батуми, бар в Старом Батуми, бар с девушками Батуми, танцы в Батуми",
    },
    nav: {
      about: "О нас",
      drinks: "Напитки",
      events: "Программа",
      gallery: "Галерея",
      location: "Адрес",
      callNow: "Позвонить",
      menu: "Меню",
      language: "Язык",
      close: "Закрыть",
    },
    hero: {
      location: "Старый Батуми",
      title: "AURA BAR",
      subtitle: "Место, куда мужчины приходят за приятной компанией",
      tagline: "Уютные столики • Приятная компания • Хорошие напитки • Открыты допоздна",
      ctaCall: "Позвонить",
      ctaDrinks: "Посмотреть напитки",
      scrollToAbout: "Узнать больше об Aura Bar",
    },
    about: {
      heading: "Атмосфера Aura",
      subtitle: "Место, где каждый джентльмен чувствует себя желанным гостем",
      paragraph1:
        "Aura Bar — не большой шумный клуб, а маленький уютный бар в сердце Старого Батуми. Сюда мужчины приходят, чтобы провести вечер в приятной женской компании. Нана и её команда каждый вечер готовы поддержать разговор, разделить с вами напиток и сделать ночь запоминающейся.",
      paragraph2:
        "Здесь нет огромного танцпола или толпы у стойки. Вместо этого вы можете расположиться с девушками за уютным столиком, послушать хорошую музыку, выпить любимый напиток и просто наслаждаться вечером. Лично, тепло и в стиле Aura.",
      paragraph3: "Небольшой бар. Очаровательные девушки. Незабываемые вечера.",
      ladies: "Очаровательные Девушки",
      ladiesDesc: "Нана и её команда уделяют каждому гостю личное внимание",
      tables: "Уютные Столики",
      tablesDesc: "Отдыхайте с девушками за удобным столиком, вдали от толпы",
      welcome: "Тёплый Приём",
      welcomeDesc: "Каждого джентльмена встречают как друга с первых минут",
      social: "Подписывайтесь на Aura Bar",
    },
    drinks: {
      heading: "Карта Напитков",
      beer: "Пиво",
      whisky: "Виски",
      vodka: "Водка",
      mixed: "Смешанные Напитки",
      wine: "Вино и Игристое",
      coffee: "Кофе и Другое",
      perGlass: "за бокал",
      perBottle: "за бутылку",
    },
    events: {
      heading: "У Каждого Вечера Своё Настроение",
      mon: { short: "ПН", name: "Спокойный Вечер", desc: "Акустическая музыка, уютная атмосфера и приятное общение с девушками" },
      tue: { short: "ВТ", name: "Женский Вечер", desc: "Комплимент-шоты для девушек и поп-хиты всю ночь" },
      wed: { short: "СР", name: "Караоке", desc: "Пойте от души — здесь вас никто не осудит" },
      thu: { short: "ЧТ", name: "Вечер Ностальгии", desc: "Хиты 80-х, 90-х и 2000-х" },
      fri: { short: "ПТ", name: "Танцевальная Пятница", desc: "DJ за пультом, приглушённый свет и громкая музыка" },
      sat: { short: "СБ", name: "Главная Ночь", desc: "Настоящая вечеринка и танцы до рассвета" },
      sun: { short: "ВС", name: "Воскресная Встреча", desc: "Живая музыка, вино и спокойный вечер вместе" },
    },
    gallery: {
      heading: "Атмосфера",
      view: "Увеличить",
      images: [
        "Выбор виски",
        "Разливное пиво",
        "Бокалы вина",
        "Танцы до поздней ночи",
        "Барная стойка Aura Bar",
        "Aura Bar со стороны улицы",
        "Праздник с просекко",
        "Цветы и детали интерьера",
      ],
    },
    location: {
      heading: "Приходите к Нам",
      address: "Адрес",
      addressValue: "Старый Батуми, Батуми, Грузия",
      hours: "Часы Работы",
      hoursValue: "Каждый вечер с 20:00 до поздней ночи",
      phone: "Телефон / WhatsApp",
      callOrWhatsapp: "Позвоните или Напишите в WhatsApp",
      noReservation: "Бронировать не нужно — просто приходите",
      mapTitle: "Карта с расположением Aura Bar в Старом Батуми",
    },
    footer: {
      rights: "© 2026 Aura Bar Батуми",
      madeWith: "Сделано с любовью ❤️",
    },
    whatsapp: {
      message: "Здравствуйте, Нана! Я хотел бы прийти сегодня вечером в Aura Bar.",
      ariaLabel: "Написать Aura Bar в WhatsApp",
    },
  },
};

export default translations;
