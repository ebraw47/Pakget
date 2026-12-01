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
          className={`mx-auto flex items-center justify-center bg-gradient-to-b from-[#0B1628] to-[#07111F] ${
            isPortrait ? 'min-h-[420px] sm:min-h-[520px]' : 'min-h-[180px] sm:min-h-[240px]'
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
                ? 'max-h-[560px] max-w-[320px] sm:max-w-[360px]'
                : 'max-h-[280px] sm:max-h-[320px]'
            }`}
            priority={index === 0}
            quality={85}
            sizes="(max-width: 768px) 90vw, 720px"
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

        <div className="flex flex-wrap items-center justify-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show ${slide.title}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index
                  ? 'w-7 bg-[#2F80FF]'
                  : 'w-2.5 bg-gray-600 hover:bg-[#3B9EFF]'
              }`}
            />
          ))}
        </div>

        <div className="mt-2 flex gap-2 overflow-x-auto pb-1 max-w-full px-1">
          {slides.map((slide, i) => (
            <button
              key={`thumb-${slide.src}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Thumbnail ${slide.title}`}
              className={`relative h-16 w-12 shrink-0 overflow-hidden rounded-lg border transition sm:h-20 sm:w-14 ${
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
                sizes="56px"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
