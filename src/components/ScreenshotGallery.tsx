'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

export type GallerySlide = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

type ScreenshotGalleryProps = {
  slides: readonly GallerySlide[];
  autoPlayMs?: number;
};

export default function ScreenshotGallery({
  slides,
  autoPlayMs = 4500,
}: ScreenshotGalleryProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = slides.length;
  const current = slides[index];

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlayMs, paused, total]);

  if (!current) return null;

  const isPortrait = current.height > current.width;

  return (
    <div
      className="relative mx-auto w-full max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-[#2F80FF]/25 bg-[#090807] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          const end = e.changedTouches[0]?.clientX;
          touchStartX.current = null;
          if (start == null || end == null) return;
          const delta = end - start;
          if (Math.abs(delta) < 40) return;
          if (delta < 0) next();
          else prev();
        }}
      >
        <div
          className={`mx-auto flex items-center justify-center bg-gradient-to-b from-[#0B1628] to-[#07111F] px-2 py-3 sm:px-4 sm:py-4 ${
            isPortrait ? 'min-h-[360px] sm:min-h-[480px]' : 'min-h-[140px] sm:min-h-[220px]'
          }`}
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            title={current.title}
            width={current.width}
            height={current.height}
            className={`h-auto w-full object-contain transition-opacity duration-300 ${
              isPortrait
                ? 'max-h-[min(70vh,480px)] max-w-[280px] sm:max-w-[320px]'
                : 'max-h-[160px] sm:max-h-[240px] md:max-h-[280px]'
            }`}
            priority={index === 0}
            quality={85}
            sizes="(max-width: 768px) 94vw, 720px"
          />
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous screenshot"
          className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#2F80FF]/40 bg-[#07111F]/85 text-white backdrop-blur-sm transition hover:bg-[#2F80FF]/20"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next screenshot"
          className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#2F80FF]/40 bg-[#07111F]/85 text-white backdrop-blur-sm transition hover:bg-[#2F80FF]/20"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        <p className="text-center text-lg font-semibold text-white">
          {current.title}
          <span className="ml-2 text-sm font-normal text-gray-400">
            {index + 1} / {total}
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show ${slide.title}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
              className="group flex h-11 w-11 items-center justify-center rounded-full"
            >
              <span
                aria-hidden="true"
                className={`rounded-full transition-all ${
                  i === index
                    ? 'h-2.5 w-7 bg-[#2F80FF]'
                    : 'h-2.5 w-2.5 bg-gray-600 group-hover:bg-[#3B9EFF]'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-2 flex max-w-full gap-2 overflow-x-auto px-1 pb-1">
          {slides.map((slide, i) => {
            const thumbPortrait = slide.height > slide.width;
            return (
              <button
                key={`thumb-${slide.src}`}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Thumbnail ${slide.title}`}
                className={`relative shrink-0 overflow-hidden rounded-lg border transition ${
                  thumbPortrait
                    ? 'h-16 w-12 sm:h-20 sm:w-14'
                    : 'h-12 w-24 sm:h-14 sm:w-28'
                } ${
                  i === index
                    ? 'border-[#2F80FF] ring-2 ring-[#2F80FF]/40'
                    : 'border-gray-700 opacity-70 hover:opacity-100'
                }`}
              >
                <Image
                  src={slide.src}
                  alt=""
                  width={slide.width}
                  height={slide.height}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  sizes={thumbPortrait ? '56px' : '112px'}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
