import Image from "next/image";

type DesktopScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
};

export default function DesktopScreenshot({
  src,
  alt,
  title,
  width,
  height,
  priority = false,
}: DesktopScreenshotProps) {
  const isWide = width / Math.max(height, 1) >= 2;

  return (
    <figure className="mx-auto w-full max-w-3xl px-1 sm:px-0">
      <div className="rounded-[1.1rem] border-[8px] sm:border-[10px] border-[#2A2420] bg-[#090807] p-1.5 sm:p-2 shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-[#2F80FF]/35">
        <div
          className={`relative mx-auto overflow-hidden rounded-lg bg-black ${
            isWide
              ? "aspect-[1024/236] max-h-[220px] sm:max-h-[280px]"
              : "aspect-video max-h-[280px] sm:max-h-[390px]"
          }`}
        >
          <Image
            src={src}
            alt={alt}
            title={title}
            width={width}
            height={height}
            className="h-full w-full object-contain"
            priority={priority}
            quality={85}
            sizes="(max-width: 768px) 94vw, 768px"
          />
        </div>
      </div>
      <div aria-hidden="true" className="mx-auto h-8 w-16 sm:h-12 sm:w-24 bg-[#2A2420]" />
      <div
        aria-hidden="true"
        className="mx-auto h-2.5 w-36 sm:h-3 sm:w-52 rounded-full bg-[#40372F] shadow-lg"
      />
      <figcaption className="sr-only">{title}</figcaption>
    </figure>
  );
}
