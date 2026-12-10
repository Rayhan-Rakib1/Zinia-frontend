'use client';

import Image from 'next/image';
import {
  type KeyboardEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn, getImageUrl } from '@/lib/utils';

interface ProductImageGalleryProps {
  images: (string | undefined)[];
  productName: string;
  discount?: number;
}

export function ProductImageGallery({ images, productName, discount }: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isZoomed, setIsZoomed] = useState(false);
  const [loaded, setLoaded] = useState<Set<number>>(new Set([0]));
  const mainImageRef = useRef<HTMLDivElement>(null);
  const thumbnailListRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const thumbnailRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lightboxImageRef = useRef<HTMLDivElement>(null);

  const validImages = images.filter(Boolean) as string[];
  const hasMultiple = validImages.length > 1;

  const goTo = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(index, validImages.length - 1));
      setActiveIndex(next);
      setLoaded((prev) => new Set(prev).add(next));
      setIsZoomed(false);
    },
    [validImages.length]
  );

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    goTo(activeIndex === 0 ? validImages.length - 1 : activeIndex - 1);
  }, [activeIndex, hasMultiple, validImages.length, goTo]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    goTo(activeIndex === validImages.length - 1 ? 0 : activeIndex + 1);
  }, [activeIndex, hasMultiple, validImages.length, goTo]);

  const openLightbox = useCallback(() => {
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
    setIsZoomed(false);
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent | globalThis.KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') {
          if (isZoomed) {
            setIsZoomed(false);
          } else {
            closeLightbox();
          }
        } else if (e.key === 'ArrowLeft') {
          goPrev();
        } else if (e.key === 'ArrowRight') {
          goNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown as EventListener);
    return () => window.removeEventListener('keydown', handleKeyDown as EventListener);
  }, [lightboxOpen, closeLightbox, goPrev, goNext, isZoomed]);

  useEffect(() => {
    thumbnailRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeIndex]);

  const handleLightboxMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!lightboxImageRef.current) return;
    const rect = lightboxImageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const toggleLightboxZoom = (e: React.MouseEvent) => {
    if (!lightboxImageRef.current) return;
    if (!isZoomed) {
      const rect = lightboxImageRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
      setIsZoomed(true);
    } else {
      setIsZoomed(false);
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    const touch = e.touches[0];
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current || !hasMultiple) return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - swipeStartRef.current.x;
    const deltaY = touch.clientY - swipeStartRef.current.y;
    const isHorizontal = Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2;
    if (isHorizontal) {
      deltaX < 0 ? goNext() : goPrev();
    }
    swipeStartRef.current = null;
  };

  const handleTouchCancel = () => {
    swipeStartRef.current = null;
  };

  if (validImages.length === 0) {
    return (
      <div className="relative aspect-square overflow-hidden rounded-lg border border-[#eadfd4] bg-[#f5f0eb]">
        <Image
          src="/placeholder-product.svg"
          alt={productName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-contain p-8"
        />
      </div>
    );
  }

  return (
    <>
      {/* Main image */}
      <div>
        <div
          ref={mainImageRef}
          className="relative aspect-square touch-pan-y select-none overflow-hidden rounded-lg border border-[#eadfd4] bg-[#f5f0eb] shadow-[0_20px_60px_rgba(63,45,31,0.08)]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
        >
          {discount && discount > 0 && (
            <span className="absolute left-3 top-3 z-20 rounded-md bg-[#c2412d] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white sm:left-4 sm:top-4 sm:text-xs">
              Save {discount}%
            </span>
          )}

          {/* Image counter */}
          {hasMultiple && (
            <span className="absolute bottom-3 left-3 z-20 rounded-md bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm sm:bottom-4 sm:left-4 sm:text-xs">
              {activeIndex + 1} / {validImages.length}
            </span>
          )}

          {/* Main image */}
          <Image
            src={getImageUrl(validImages[activeIndex])}
            alt={`${productName} image ${activeIndex + 1}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className={cn(
              'cursor-zoom-in object-contain transition-opacity duration-300',
              loaded.has(activeIndex) ? 'opacity-100' : 'opacity-0'
            )}
            onClick={openLightbox}
            onLoad={() => setLoaded((prev) => new Set(prev).add(activeIndex))}
          />

          {/* Nav arrows on image */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-2 top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#191512] opacity-0 shadow-lg backdrop-blur-sm transition-opacity hover:bg-white md:left-3 md:size-10 md:opacity-0 md:hover:opacity-100"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-4 md:size-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-2 top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#191512] opacity-0 shadow-lg backdrop-blur-sm transition-opacity hover:bg-white md:right-3 md:size-10 md:opacity-0 md:hover:opacity-100"
                aria-label="Next image"
              >
                <ChevronRight className="size-4 md:size-5" />
              </button>
            </>
          )}

          {/* Dot indicators (mobile only) */}
          {hasMultiple && (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5 md:hidden">
              {validImages.map((_, index) => (
                <span
                  key={index}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    activeIndex === index ? 'w-5 bg-[#191512]' : 'w-1.5 bg-[#8e8378]/40'
                  )}
                />
              ))}
            </div>
          )}
        </div>

        {/* Thumbnails - horizontal strip (all screen sizes) */}
        {hasMultiple && (
          <div
            ref={thumbnailListRef}
            className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1"
          >
            {validImages.map((image, index) => (
              <button
                key={`thumb-${index}`}
                ref={(node) => {
                  thumbnailRefs.current[index] = node;
                }}
                type="button"
                onClick={() => goTo(index)}
                className={cn(
                  'relative size-14 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-all duration-200 sm:size-[72px]',
                  activeIndex === index
                    ? 'border-[#191512] shadow-sm'
                    : 'border-transparent opacity-60 hover:opacity-100'
                )}
                aria-label={`${productName} image ${index + 1}`}
              >
                <Image
                  src={getImageUrl(image)}
                  alt={`${productName} thumbnail ${index + 1}`}
                  fill
                  sizes="72px"
                  className="object-contain p-1"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / gallery */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image ${activeIndex + 1} of ${validImages.length}`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isZoomed) {
                setIsZoomed(false);
              } else {
                closeLightbox();
              }
            }}
            className="absolute right-4 top-4 z-30 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
            aria-label={isZoomed ? 'Unzoom' : 'Close gallery'}
          >
            <X className="size-6" />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-3 top-1/2 z-30 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 md:left-6"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-7" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-3 top-1/2 z-30 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 md:right-6"
                aria-label="Next image"
              >
                <ChevronRight className="size-7" />
              </button>
            </>
          )}

          <div
            ref={lightboxImageRef}
            className="relative flex h-full w-full items-center justify-center p-4 sm:p-8 md:p-16"
            onClick={(e) => e.stopPropagation()}
            onMouseMove={handleLightboxMouseMove}
          >
            <div
              className={cn(
                'relative h-full w-full max-h-full max-w-full overflow-hidden',
                isZoomed && 'cursor-zoom-out'
              )}
            >
              <Image
                src={getImageUrl(validImages[activeIndex])}
                alt={`${productName} image ${activeIndex + 1}`}
                fill
                priority
                sizes="100vw"
                className={cn(
                  'object-contain',
                  isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                )}
                style={{
                  transform: isZoomed ? 'scale(2.5)' : 'scale(1)',
                  transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                  transition: 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
                onClick={toggleLightboxZoom}
              />
            </div>
            {hasMultiple && (
              <span className="absolute bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                {activeIndex + 1} / {validImages.length}
              </span>
            )}
          </div>
        </div>
      )}
    </>
  );
}
