'use client';

import { useLanguage } from '@/lib/language-context';

const dayConfig = [
  { key: 'mon' as const, label: 'MON', color: 'border-t-nana-yellow', accent: 'text-nana-yellow', iconColor: 'text-nana-yellow' },
  { key: 'tue' as const, label: 'TUE', color: 'border-t-nana-pink', accent: 'text-nana-pink', iconColor: 'text-nana-pink' },
  { key: 'wed' as const, label: 'WED', color: 'border-t-nana-green', accent: 'text-nana-green', iconColor: 'text-nana-green' },
  { key: 'thu' as const, label: 'THU', color: 'border-t-nana-orange', accent: 'text-nana-orange', iconColor: 'text-nana-orange' },
  { key: 'fri' as const, label: 'FRI', color: 'border-t-nana-red', accent: 'text-nana-red', iconColor: 'text-nana-red' },
  { key: 'sat' as const, label: 'SAT', color: 'border-t-nana-yellow', accent: 'text-nana-yellow', iconColor: 'text-nana-yellow' },
  { key: 'sun' as const, label: 'SUN', color: 'border-t-nana-green', accent: 'text-nana-green', iconColor: 'text-nana-green' },
];

function MusicNote({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`size-5 ${className || ''}`}>
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  );
}

export default function Events() {
  const { t } = useLanguage();

  return (
    <section id="events" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-nana-yellow text-center mb-10 sm:mb-14 neon-glow"
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
        >
          {t.events.heading}
        </h2>

        {/* Day Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {dayConfig.map((day, index) => {
            const eventData = t.events[day.key];
            return (
              <div
                key={day.key}
                className={`glass-card rounded-2xl p-5 border-t-2 ${day.color} hover:scale-[1.03] transition-all duration-300 hover:shadow-lg`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Day Label */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-bold tracking-widest ${day.accent}`}>
                    {day.label}
                  </span>
                  <MusicNote className={day.iconColor} />
                </div>

                {/* Event Name */}
                <h3
                  className={`text-lg sm:text-xl font-semibold mb-2 ${day.accent}`}
                  style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                >
                  {eventData.name}
                </h3>

                {/* Description */}
                <p className="text-nana-cream/60 text-sm leading-relaxed">
                  {eventData.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
