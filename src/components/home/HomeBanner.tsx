"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getImageUrl } from "@/lib/utils";

type Banner = {
  _id?: string;
  id?: string;
  title?: string;
  image: string;
  image_desktop?: string | null;
  link?: string | null;
  redirect_url?: string;
};

type HomeBannerProps = {
  banners: Banner[];
};

const AUTOPLAY_DELAY = 5200;

export default function HomeBanner({ banners }: HomeBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const validBanners = useMemo(
    () => banners.filter((banner) => banner.image),
    [banners]
  );

  const total = validBanners.length;

  const goToSlide = useCallback(
    (index: number) => {
      if (!total) return;
      setActiveIndex((index + total) % total);
    },
    [total]
  );

  const goToPrevious = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  const goToNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (isPaused || total < 2) return;

    const timer = window.setInterval(goToNext, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [goToNext, isPaused, total]);

  if (!total) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Promotional banners"
      className="w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") goToPrevious();
        if (event.key === "ArrowRight") goToNext();
      }}
    >
      <div className="w-full">
        <div
          className="group relative isolate overflow-hidden bg-zinc-950 shadow-[0_18px_70px_rgba(23,23,23,0.12)]"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const distance = touchStartX.current - (event.changedTouches[0]?.clientX ?? 0);
            touchStartX.current = null;

            if (Math.abs(distance) < 42) return;
            if (distance > 0) goToNext();
            else goToPrevious();
          }}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {validBanners.map((banner, index) => (
              <Link
                aria-label={banner.title || `Open promotional banner ${index + 1}`}
                aria-roledescription="slide"
                aria-hidden={activeIndex !== index}
                className="relative block h-[clamp(300px,calc(100svh-8rem),680px)] min-w-full overflow-hidden sm:h-[clamp(360px,calc(100svh-8.5rem),720px)] lg:h-[clamp(420px,calc(100vh-220px),620px)]"
                href={banner.link || banner.redirect_url || "/"}
                key={banner._id || banner.id || index}
                tabIndex={activeIndex === index ? 0 : -1}
              >
                <picture>
                  {banner.image_desktop ? (
                    <source media="(max-width: 768px)" srcSet={getImageUrl(banner.image)} />
                  ) : null}
                  <Image
                    src={getImageUrl(banner.image_desktop || banner.image)}
                    alt={banner.title || `Zinnia Bangladesh collection — slide ${index + 1}`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, 1280px"
                    className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.03]"
                  />
                </picture>
                <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.28),rgba(0,0,0,0.02)_46%,rgba(0,0,0,0.22))]" />
                <span className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent" />
              </Link>
            ))}
          </div>

          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous banner"
                onClick={goToPrevious}
                className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-black/35 text-white opacity-100 shadow-lg backdrop-blur-md transition hover:bg-white hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5 sm:size-11 lg:opacity-0 lg:group-hover:opacity-100"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next banner"
                onClick={goToNext}
                className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-black/35 text-white opacity-100 shadow-lg backdrop-blur-md transition hover:bg-white hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:size-11 lg:opacity-0 lg:group-hover:opacity-100"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>

              <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2 sm:bottom-5">
                {validBanners.map((banner, index) => (
                  <button
                    type="button"
                    key={banner._id || banner.id || index}
                    aria-label={`Go to banner ${index + 1}`}
                    aria-current={activeIndex === index}
                    onClick={() => goToSlide(index)}
                    className="h-2.5 rounded-full border border-white/45 bg-white/45 transition-all duration-300 hover:bg-white aria-current:w-9 aria-current:bg-white aria-current:shadow-[0_0_0_3px_rgba(255,255,255,0.22)] not-aria-current:w-2.5"
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
