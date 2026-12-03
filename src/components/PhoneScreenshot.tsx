import Image from "next/image";

type PhoneScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
};

/** Phone-framed screenshot that stays readable on mobile and desktop */
export default function PhoneScreenshot({
  src,
  alt,
  title,
  width,
  height,
  priority = false,
  className = "",
}: PhoneScreenshotProps) {
  const isPortrait = height >= width;

  return (
    <figure
      className={`mx-auto w-full ${
        isPortrait
          ? "max-w-[220px] sm:max-w-[240px] md:max-w-[260px]"
          : "max-w-full md:max-w-[560px]"
      } ${className}`}
    >
      <div
        className={`overflow-hidden border border-[#2F80FF]/30 bg-[#090807] shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-1 ring-[#2F80FF]/15 ${
          isPortrait
            ? "rounded-[1.75rem] p-1.5"
            : "rounded-2xl p-1"
        }`}
      >
        <div
          className={`overflow-hidden bg-black ${
            isPortrait ? "rounded-[1.35rem]" : "rounded-xl"
          }`}
        >
          <Image
            src={src}
            alt={alt}
            title={title}
            width={width}
            height={height}
            className={`h-auto w-full object-contain ${
              isPortrait
                ? "max-h-[min(68vh,480px)]"
                : "max-h-[min(40vh,280px)]"
            }`}
            priority={priority}
            quality={85}
            sizes={
              isPortrait
                ? "(max-width: 640px) 220px, (max-width: 768px) 240px, 260px"
                : "(max-width: 768px) 92vw, 560px"
            }
          />
        </div>
      </div>
      <figcaption className="mt-2 text-center text-sm text-gray-400">
        {title}
      </figcaption>
    </figure>
  );
}
