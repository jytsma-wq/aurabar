import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { siteConfig, type SocialLinkName } from '@/lib/site';

const socialIcons: Record<SocialLinkName, ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="17" cy="7" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="5" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.16 15a6.34 6.34 0 0 0 6.33 6.33 6.34 6.34 0 0 0 6.34-6.33V8.54a8.27 8.27 0 0 0 3.76.94V6.04a4.83 4.83 0 0 1-0-.69z" />
    </svg>
  ),
};

const linkClasses = {
  card: 'glass-card rounded-xl p-3 text-nana-cream/70 hover:text-nana-yellow hover:border-nana-yellow/30 transition-all duration-300 min-w-[48px] min-h-[48px] flex items-center justify-center',
  footer: 'text-nana-cream/50 hover:text-nana-yellow transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center',
};

interface SocialLinksProps {
  className?: string;
  variant?: keyof typeof linkClasses;
}

export default function SocialLinks({ className, variant = 'card' }: SocialLinksProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {siteConfig.social.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClasses[variant]}
          aria-label={social.name}
        >
          {socialIcons[social.name]}
        </a>
      ))}
    </div>
  );
}
