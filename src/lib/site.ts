export const siteConfig = {
  name: 'Aura Bar',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aurabar.batumi',
  phone: {
    e164: process.env.NEXT_PUBLIC_AURA_PHONE_E164 ?? '+995555123456',
    display: process.env.NEXT_PUBLIC_AURA_PHONE_DISPLAY ?? '+995 555 123 456',
  },
  address: {
    locality: 'Batumi',
    region: 'Adjara',
    country: 'GE',
    street: 'Old Center',
  },
  social: [
    {
      name: 'Instagram',
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? 'https://instagram.com/aurabar.batumi',
    },
    {
      name: 'Facebook',
      href: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? 'https://facebook.com/aurabar.batumi',
    },
    {
      name: 'TikTok',
      href: process.env.NEXT_PUBLIC_TIKTOK_URL ?? 'https://tiktok.com/@aurabar.batumi',
    },
  ],
} as const;

export const contactLinks = {
  phone: `tel:${siteConfig.phone.e164}`,
  whatsapp: `https://wa.me/${siteConfig.phone.e164.replace(/\D/g, '')}`,
} as const;

export type SocialLinkName = (typeof siteConfig.social)[number]['name'];
