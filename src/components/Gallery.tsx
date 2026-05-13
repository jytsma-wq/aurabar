'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

const galleryImages = [
  { src: '/images/gallery-whisky.jpg', alt: 'Whisky selection' },
  { src: '/images/gallery-beer.jpg', alt: 'Beer on tap' },
  { src: '/images/gallery-wine.jpg', alt: 'Wine glasses' },
  { src: '/images/gallery-dance.jpg', alt: 'Dancing the night away' },
  { src: '/images/gallery-counter.jpg', alt: 'Bar counter' },
  { src: '/images/gallery-street.jpg', alt: 'Street view' },
  { src: '/images/gallery-prosecco.jpg', alt: 'Prosecco celebration' },
  { src: '/images/gallery-flowers.jpg', alt: 'Flowers and decor' },
];

// Colorful placeholder cards for when images aren't available
const placeholderColors = [
  'from-nana-pink/30 to-nana-red/20',
  'from-nana-yellow/30 to-nana-orange/20',
  'from-nana-green/30 to-nana-yellow/20',
  'from-nana-orange/30 to-nana-pink/20',
  'from-nana-red/30 to-nana-pink/20',
  'from-nana-yellow/30 to-nana-green/20',
  'from-nana-pink/30 to-nana-orange/20',
  'from-nana-green/30 to-nana-red/20',
];

const placeholderIcons = [
  '🥃', '🍻', '🍷', '💃', '🎵', '🌃', '🥂', '🌸',
];

export default function Gallery() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAlt, setSelectedAlt] = useState<string>('');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const openLightbox = (src: string, alt: string) => {
    if (!imageErrors[src]) {
      setSelectedImage(src);
      setSelectedAlt(alt);
    }
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setSelectedAlt('');
  };

  const handleImageError = (src: string) => {
    setImageErrors(prev => ({ ...prev, [src]: true }));
  };

  return (
    <section id="gallery" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-nana-yellow text-center mb-10 sm:mb-14 neon-glow"
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
        >
          {t.gallery.heading}
        </h2>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.src}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => openLightbox(image.src, image.alt)}
            >
              <div className="relative overflow-hidden rounded-xl">
                {!imageErrors[image.src] ? (
                  <>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={400}
                      height={index % 3 === 0 ? 500 : index % 3 === 1 ? 350 : 450}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      onError={() => handleImageError(image.src)}
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                        View
                      </span>
                    </div>
                  </>
                ) : (
                  /* Placeholder card when image is not available */
                  <div className={`w-full bg-gradient-to-br ${placeholderColors[index]} flex flex-col items-center justify-center p-8 ${index % 3 === 0 ? 'min-h-[280px]' : index % 3 === 1 ? 'min-h-[220px]' : 'min-h-[250px]'}`}>
                    <span className="text-5xl mb-3">{placeholderIcons[index]}</span>
                    <span className="text-nana-cream/60 text-sm font-medium">{image.alt}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && closeLightbox()}>
        <DialogContent className="bg-black/95 border-white/10 max-w-4xl p-2 sm:p-4" showCloseButton>
          <DialogTitle className="sr-only">{selectedAlt}</DialogTitle>
          {selectedImage && (
            <div className="relative w-full">
              <Image
                src={selectedImage}
                alt={selectedAlt}
                width={1200}
                height={800}
                className="w-full h-auto rounded-lg object-contain max-h-[80vh]"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
