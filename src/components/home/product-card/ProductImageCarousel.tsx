'use client';

import { Button } from '@/components/ui/button';
import { cn, getImageUrl } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Heart, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ProductImageCarouselProps {
  productImages: string[];
  productName: string;
  discount: number;
  isInStock: boolean;
  wishlisted: boolean;
  isAddingToWishlist: boolean;
  onWishlistClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

type SlideDirection = 'next' | 'prev';

export function ProductImageCarousel({
  productImages,
  productName,
  discount,
  isInStock,
  wishlisted,
  isAddingToWishlist,
  onWishlistClick,
}: ProductImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<SlideDirection>('next');
  const [isAnimating, setIsAnimating] = useState(false);
  const animationTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const hasMultipleImages = productImages.length > 1;

  const navigate = useCallback((nextIndex: number, dir: SlideDirection) => {
    if (isAnimating || nextIndex === activeIndex) return;
    if (animationTimeout.current) clearTimeout(animationTimeout.current);

    setPrevIndex(activeIndex);
    setDirection(dir);
    setActiveIndex(nextIndex);
    setIsAnimating(true);
    animationTimeout.current = setTimeout(() => {
      setPrevIndex(null);
      setIsAnimating(false);
    }, 400);
  }, [activeIndex, isAnimating]);

  const goToNext = useCallback(() => {
    const next = activeIndex === productImages.length - 1 ? 0 : activeIndex + 1;
    navigate(next, 'next');
  }, [activeIndex, navigate, productImages.length]);

  const goToPrev = useCallback(() => {
    const prev = activeIndex === 0 ? productImages.length - 1 : activeIndex - 1;
    navigate(prev, 'prev');
  }, [activeIndex, navigate, productImages.length]);

  const handleDotClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const index = Number(event.currentTarget.dataset.index || 0);
    if (index === activeIndex) return;

    navigate(index, index > activeIndex ? 'next' : 'prev');
  }, [activeIndex, navigate]);

  useEffect(() => {
    if (!hasMultipleImages) return;
    const interval = setInterval(goToNext, 4000);
    return () => clearInterval(interval);
  }, [goToNext, hasMultipleImages]);

  useEffect(() => {
    return () => {
      if (animationTimeout.current) clearTimeout(animationTimeout.current);
    };
  }, []);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages) return;
    swipeStartRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current || !hasMultipleImages) return;

    const deltaX = event.changedTouches[0].clientX - swipeStartRef.current.x;
    const deltaY = event.changedTouches[0].clientY - swipeStartRef.current.y;
    const isHorizontal = Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2;

    if (isHorizontal) {
      if (deltaX < 0) goToNext();
      else goToPrev();
    }

    swipeStartRef.current = null;
  };

  return (
    <div
      className="relative aspect-square touch-pan-y select-none overflow-hidden bg-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        swipeStartRef.current = null;
      }}
    >
      <div className="relative h-full w-full">
        {isAnimating && prevIndex !== null && (
          <div
            className="absolute inset-0"
            style={{ animation: `slideOut${direction === 'next' ? 'Left' : 'Right'} 400ms ease-in-out forwards` }}
          >
            <Image
              src={getImageUrl(productImages[prevIndex])}
              alt={`${productName} - Image ${prevIndex + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain"
            />
          </div>
        )}

        <div
          className="absolute inset-0"
          style={{
            animation: isAnimating && prevIndex !== null
              ? `slideIn${direction === 'next' ? 'Right' : 'Left'} 400ms ease-in-out forwards`
              : undefined,
          }}
        >
          <Image
            src={getImageUrl(productImages[activeIndex])}
            alt={`${productName} - Image ${activeIndex + 1} of ${productImages.length}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      <style>{`
        @keyframes slideOutLeft  { from { transform: translateX(0); }    to { transform: translateX(-100%); } }
        @keyframes slideOutRight { from { transform: translateX(0); }    to { transform: translateX(100%);  } }
        @keyframes slideInRight  { from { transform: translateX(100%); } to { transform: translateX(0);     } }
        @keyframes slideInLeft   { from { transform: translateX(-100%); } to { transform: translateX(0);    } }
      `}</style>

      {discount > 0 && (
        <div className="absolute left-1.5 top-1.5 z-10 rounded-full border border-accent/25 bg-background/85 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-accent shadow-sm backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px] sm:font-medium">
          Save {discount}%
        </div>
      )}

      {!isInStock && (
        <div className="absolute right-3 top-3 z-10 rounded-full bg-destructive px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-destructive-foreground shadow-sm">
          Out of Stock
        </div>
      )}

      {hasMultipleImages && (
        <ImageNavigationControls
          activeIndex={activeIndex}
          imageCount={productImages.length}
          onDotClick={handleDotClick}
          onNext={goToNext}
          onPrev={goToPrev}
        />
      )}

      <Button
        size="icon"
        variant="ghost"
        className="absolute right-1.5 top-1.5 z-30 h-7 w-7 rounded-full bg-white/90 opacity-100 shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white sm:right-3 sm:top-3 sm:h-8 sm:w-8 sm:opacity-0 sm:group-hover:opacity-100"
        aria-label={`${wishlisted ? 'Remove' : 'Add'} ${productName} ${wishlisted ? 'from' : 'to'} wishlist`}
        onClick={onWishlistClick}
        disabled={isAddingToWishlist}
      >
        {isAddingToWishlist ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin sm:h-4 sm:w-4" />
        ) : (
          <Heart className={cn('h-3.5 w-3.5 sm:h-4 sm:w-4', wishlisted && 'fill-primary text-primary')} />
        )}
      </Button>
    </div>
  );
}

interface ImageNavigationControlsProps {
  activeIndex: number;
  imageCount: number;
  onDotClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onNext: () => void;
  onPrev: () => void;
}

function ImageNavigationControls({ activeIndex, imageCount, onDotClick, onNext, onPrev }: ImageNavigationControlsProps) {
  return (
    <>
      <Button
        size="icon"
        variant="ghost"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        className="absolute left-2 top-1/2 z-30 hidden h-8 w-8 -translate-y-1/2 rounded-full bg-white/90 opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white group-hover:opacity-100 md:inline-flex"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="ghost"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        className="absolute right-2 top-1/2 z-30 hidden h-8 w-8 -translate-y-1/2 rounded-full bg-white/90 opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white group-hover:opacity-100 md:inline-flex"
        aria-label="Next image"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      <div className="absolute bottom-2.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/30 bg-white/25 px-1 py-0.5 shadow-sm shadow-slate-950/10 backdrop-blur-md">
        {Array.from({ length: imageCount }).map((_, index) => (
          <button
            key={index}
            data-index={index}
            onClick={onDotClick}
            className={cn(
              'relative z-30 h-1 rounded-full transition-all duration-300',
              index === activeIndex ? 'w-3 bg-primary shadow-sm' : 'w-1 bg-slate-500/35 hover:bg-slate-700/45',
            )}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </>
  );
}
