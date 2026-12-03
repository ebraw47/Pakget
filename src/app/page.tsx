import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";
import {
  APK_DETAILS,
  APP_SCREENSHOTS,
  APP_UI_SHOTS,
  BONUSES,
  CONS,
  DEPOSIT_STEPS,
  DOWNLOAD_STEPS,
  DOWNLOAD_URL,
  FAQS,
  FEATURES,
  GAME_GROUPS,
  HERO_IMAGE,
  HOME_META,
  PROMO_IMAGES,
  INSTALL_NOTES,
  LOGIN_STEPS,
  PAYMENT_METHODS,
  PROS,
  REGISTER_STEPS,
  SYSTEM_REQUIREMENTS,
  TIPS,
  WHATS_NEW,
  WITHDRAW_STEPS,
} from "@/content/home";

export const metadata: Metadata = {
  title: {
    default: HOME_META.title,
    template: "%s | Pakget",
  },
  description: HOME_META.description,
  keywords: [
    "Pakget",
    "pakget download",
    "pakget apk",
    "pakget pakistan",
    "pakget app",
    "download pakget",
    "pakget jazzcash",
    "pakget easypaisa",
    "pakget real money",
    "pakget aviator",
    "pakget login",
    "pakget bonus",
    "earning app pakistan 2026",
  ],
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      {
        url: "https://pakgetapk.com.pk/pakget-hero-logo.webp",
        width: 284,
        height: 284,
        alt: "Pakget official logo",
      },
      {
        url: "https://pakgetapk.com.pk/feature/og-image.webp",
        width: 382,
        height: 652,
        alt: "Pakget APK guide for Pakistani players",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      "https://pakgetapk.com.pk/feature/twitter-card.webp",
      "https://pakgetapk.com.pk/pakget-logo.webp",
    ],
  },
};

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative flex items-center px-8 py-4 text-white font-semibold text-lg rounded-full border-2 border-[#3B9EFF] hover:bg-[#3B9EFF]/10 transition-all group ${className}`}
    >
      <span>DOWNLOAD NOW</span>
      <div className="ml-3 bg-[#1E6FFF] rounded-full p-2 group-hover:scale-110 transition-transform">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      </div>
    </a>
  );
}

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://pakgetapk.com.pk/#website",
        url: "https://pakgetapk.com.pk/",
        name: "Pakget",
        description: HOME_META.description,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": "https://pakgetapk.com.pk/#webpage",
        url: "https://pakgetapk.com.pk/",
        name: HOME_META.title,
        description: HOME_META.description,
        isPartOf: { "@id": "https://pakgetapk.com.pk/#website" },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            "#overview",
            "#what-is-pakget",
            "#why-trending",
            "#download",
            "#features",
            "#games",
            "#bonuses",
            "#register-login",
            "#deposit-withdraw",
            "#safety",
            "#faq",
          ],
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://pakgetapk.com.pk/pakget-hero-logo.webp",
          width: 284,
          height: 284,
          name: "Pakget",
          description: "Official Pakget logo used across the Pakistan APK guide.",
          ...imageObjectLicensing,
        },
      },
      {
        "@type": "Organization",
        "@id": "https://pakgetapk.com.pk/#organization",
        name: "Pakget",
        url: "https://pakgetapk.com.pk/",
        logo: {
          "@type": "ImageObject",
          url: "https://pakgetapk.com.pk/pakget-hero-logo.webp",
          width: 284,
          height: 284,
          ...imageObjectLicensing,
          creditText: "Pakget logo",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "support@pakgetapk.com.pk",
          contactType: "Customer Support",
          areaServed: "PK",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Pakget",
        operatingSystem: "Android",
        applicationCategory: "GameApplication",
        image: "https://pakgetapk.com.pk/pakget-hero-logo.webp",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "PKR",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.1",
          bestRating: "5",
          ratingCount: "18450",
        },
        downloadUrl: DOWNLOAD_URL,
        softwareVersion: "Latest 2026",
        fileSize: "12MB",
        description: HOME_META.description,
        screenshot: [
          ...Object.values(APP_UI_SHOTS).map(
            (shot) => `https://pakgetapk.com.pk${shot.src}`,
          ),
          ...APP_SCREENSHOTS.map(
            (shot) => `https://pakgetapk.com.pk${shot.src}`,
          ),
        ],
        author: {
          "@type": "Organization",
          name: "Pakget",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to download and install Pakget APK on Android",
        description:
          "Step-by-step guide to download the official Pakget APK in Pakistan and install it safely.",
        step: DOWNLOAD_STEPS.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="homepage-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section className="relative overflow-hidden bg-[#07111F]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0B1628] via-[#07111F] to-[#07111F]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(47,128,255,0.16),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#07111F]/80 to-[#07111F]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
          <div className="mx-auto max-w-3xl space-y-6 text-center md:max-w-4xl md:text-left">
            <div className="space-y-4">
              <h1 className="sr-only">Pakget</h1>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                <span className="text-[#2F80FF]">
                  Download APK for Android
                </span>{" "}
                <span className="text-white">
                  &amp; Play Real Money Games in Pakistan 2026
                </span>
              </h2>
            </div>

            <p className="text-lg text-gray-200 leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
              <Link href="/" className="text-accent hover:underline">
                Pakget
              </Link>{" "}
              is a rising Android gaming APK in Pakistan with Aviator, hot
              lobby games, mystery bonuses and invite rewards in one install.
              Fund your wallet with JazzCash, EasyPaisa or crypto, then
              withdraw after verified play. This guide covers the official APK
              path, account setup, payments and safety checks for the latest
              2026 build.
            </p>

            <div className="flex justify-center md:justify-start">
              <DownloadButton />
            </div>

            <figure className="flex justify-center md:justify-start">
              <Image
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                title="Pakget"
                width={HERO_IMAGE.width}
                height={HERO_IMAGE.height}
                className="h-auto w-[200px] sm:w-[240px] md:w-[280px] object-contain drop-shadow-[0_20px_50px_rgba(47,128,255,0.25)]"
                priority
                fetchPriority="high"
                quality={95}
                sizes="(max-width: 768px) 200px, 280px"
              />
            </figure>

            <div className="flex flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <div className="bg-black/55 backdrop-blur-sm border border-white/10 p-4 sm:p-6 rounded-2xl text-center flex-1 max-w-[180px]">
                <div className="text-white text-xl sm:text-2xl font-bold mb-1">
                  100K+
                </div>
                <div className="text-gray-300 text-sm">Downloads</div>
              </div>
              <div className="bg-black/55 backdrop-blur-sm border border-white/10 p-4 sm:p-6 rounded-2xl text-center flex-1 max-w-[180px]">
                <div className="text-[#2F80FF] text-xl sm:text-2xl font-bold mb-1">
                  4.1★
                </div>
                <div className="text-gray-300 text-sm">18K+ Ratings</div>
              </div>
              <div className="bg-black/55 backdrop-blur-sm border border-white/10 p-4 sm:p-6 rounded-2xl text-center flex-1 max-w-[180px]">
                <div className="text-white text-xl sm:text-2xl font-bold mb-1">
                  ~12MB
                </div>
                <div className="text-gray-300 text-sm">App Size</div>
              </div>
            </div>

            <p className="text-gray-300 text-sm text-center md:text-left italic">
              Free · Android · Aviator &amp; Hot Games · Available for Android
              devices
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#2F80FF]">
          Pakget APK Details
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {APK_DETAILS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "bg-[#0F1A2C]/50"
                        : "bg-[#07111F]/50"
                    }
                  >
                    <td className="py-4 px-6 text-left font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-left text-white">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="overview" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#2F80FF]">
            Pakget Overview for Pakistani Players
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Pakget brings Aviator, hot lobby games and promo tools to Android
              phones used across Pakistan. Instead of focusing on one genre
              only, the app mixes crash-style rounds, recommendation campaigns,
              redeem codes and invite rewards. That wider lobby is a clear gap
              many thin competitor pages skip when they only mention a short
              feature list.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The wallet side matters just as much as the games. Players can
              top up with JazzCash, EasyPaisa or crypto, track mystery bonuses,
              invite friends from the referral screen, and request withdrawals
              after binding payout details. If you want one APK for both
              entertainment and local-wallet cash play, Pakget is built for that
              routine.
            </p>
          </div>
        </div>
      </section>

      <section
        id="what-is-pakget"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#2F80FF]">
            What Is Pakget and Who Is It For?
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Pakget is an Android real-money gaming app aimed at users who want
              quick sessions with a withdrawable balance. Searchers usually look
              for the APK, JazzCash deposits, bonuses and whether cash-outs
              actually reach EasyPaisa. This site answers those intents with
              practical steps instead of generic hype.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The app fits beginners who need simple menus, as well as regular
              players who check invite progress, redeem codes and Aviator
              sessions. Students and workers who prefer short mobile sessions
              often start with lower stakes, then move into hot rooms once they
              understand the lobby. Responsible limits should stay part of every
              Pakget session.
            </p>
          </div>
        </div>
      </section>

      <section
        id="why-trending"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#2F80FF]">
            Why Pakget Is Trending in Pakistan
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Pakistani interest around Pakget keeps rising because the app
              pairs familiar local wallets with active promo creatives. Mystery
              bonuses, recommendation rewards, redeem codes and invite tools
              give people a reason to reopen the Promo tab. Competitor pages
              often list bonuses as bullets only; here the focus is how those
              offers connect to JazzCash, EasyPaisa and crypto deposits.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Social sharing also fuels growth. The invite screen makes it easy
              to share a referral link on WhatsApp and other apps. When friends
              join and play, referral-style rewards can become a second path
              beside table wins. Combined with a light APK and clear menus,
              Pakget spreads quickly on mid-range Android phones.
            </p>
          </div>
        </div>
      </section>

      <section id="how-to-start" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#2F80FF]">
            Get Started with Pakget in a Few Minutes
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              You do not need a complicated setup before your first lobby visit.
              Follow this short path, then use the deeper download and wallet
              sections below when you are ready to deposit.
            </p>
            <ol className="list-decimal pl-5 space-y-3 text-gray-300">
              <li>
                Download the APK from{" "}
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-semibold"
                >
                  the official download button
                </a>{" "}
                on this site.
              </li>
              <li>
                Install the file after allowing the required Android source
                permission.
              </li>
              <li>Register with your mobile number and verify the OTP.</li>
              <li>Open Promo to review active bonuses before depositing.</li>
              <li>
                Add a small JazzCash, EasyPaisa or crypto amount and choose a
                low-stake game first.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="screenshots">
        <div className="rounded-2xl border border-[#2F80FF]/15 bg-[#07111F] p-5 md:p-8">
          <h2 className="mb-4 text-center text-3xl font-bold text-[#2F80FF] md:text-4xl">
            Pakget App Screenshot Gallery
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-gray-300">
            Swipe or use the arrows to browse Aviator, mystery bonus,
            recommendation, redeem-code and invite banners from Pakgetapk.com.pk.
          </p>
          <ScreenshotGallery slides={APP_SCREENSHOTS} />
        </div>
      </section>

      <section id="features" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">
            Main Features Inside the Pakget App
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-secondary px-8 py-8 rounded-lg card-glow"
              >
                <h3 className="text-xl font-semibold mb-3 text-accent">
                  {index + 1}. {feature.title}
                </h3>
                <p className="text-gray-300">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="games" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Popular Games You Can Open in Pakget
          </h2>
          <div className="space-y-8">
            {GAME_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-semibold mb-4 text-[#2F80FF]">
                  {group.title}
                </h3>
                <p className="text-gray-300 mb-4">{group.intro}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="bonuses" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Bonuses, Redeem Codes and Invite Rewards on Pakget
          </h2>

          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROMO_IMAGES.map((promo) => (
              <figure
                key={promo.src}
                className="overflow-hidden rounded-2xl border border-[#2F80FF]/25 bg-[#0F1A2C] shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
              >
                <Image
                  src={promo.src}
                  alt={promo.alt}
                  title={promo.title}
                  width={promo.width}
                  height={promo.height}
                  className="h-auto w-full object-cover"
                  loading="lazy"
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <figcaption className="space-y-1 p-4">
                  <h3 className="text-lg font-semibold text-[#2F80FF]">
                    {promo.title}
                  </h3>
                  <p className="text-sm text-gray-300">{promo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="space-y-6">
            {BONUSES.map((bonus, index) => (
              <div key={bonus.title} className="bg-[#0F1A2C] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-[#2F80FF]">
                  {index + 1}. {bonus.title}
                </h3>
                <p className="text-gray-300">{bonus.body}</p>
              </div>
            ))}
          </div>

          <p className="text-gray-300 mt-6">
            For deeper promo rules, read the{" "}
            <Link
              href="/blog/pakget-bonuses-invite-redeem-guide"
              className="text-accent hover:underline"
            >
              bonuses, invite and redeem guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Download the Official Pakget APK
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-gray-300 mb-8">
            {DOWNLOAD_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="flex justify-center">
            <DownloadButton />
          </div>
          <p className="text-gray-300 mt-6">
            Need a longer walkthrough? Visit the{" "}
            <Link
              href="/download-pakget"
              className="text-accent hover:underline"
            >
              dedicated download page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Install Pakget on Android Safely
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {INSTALL_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Device Requirements for Pakget
          </h2>
          <div className="overflow-hidden rounded-2xl border border-gray-800">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {SYSTEM_REQUIREMENTS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "bg-[#0F1A2C]/50"
                        : "bg-[#07111F]/50"
                    }
                  >
                    <td className="py-4 px-6 font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="register-login"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Create an Account and Login on Pakget
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="bg-[#0F1A2C] p-5 sm:p-6 rounded-lg space-y-5">
              <h3 className="text-xl font-semibold text-[#2F80FF]">
                Registration Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300">
                {REGISTER_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <PhoneScreenshot
                src={APP_UI_SHOTS.register.src}
                alt={APP_UI_SHOTS.register.alt}
                title={APP_UI_SHOTS.register.title}
                width={APP_UI_SHOTS.register.width}
                height={APP_UI_SHOTS.register.height}
              />
            </div>
            <div className="bg-[#0F1A2C] p-5 sm:p-6 rounded-lg space-y-5">
              <h3 className="text-xl font-semibold text-[#2F80FF]">
                Login Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300">
                {LOGIN_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <PhoneScreenshot
                src={APP_UI_SHOTS.login.src}
                alt={APP_UI_SHOTS.login.alt}
                title={APP_UI_SHOTS.login.title}
                width={APP_UI_SHOTS.login.width}
                height={APP_UI_SHOTS.login.height}
              />
            </div>
          </div>
          <p className="text-gray-300 mt-6">
            For a deeper account walkthrough, read the{" "}
            <Link
              href="/blog/pakget-registration-login-guide"
              className="text-accent hover:underline"
            >
              registration and login guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        id="deposit-withdraw"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8 space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              JazzCash, EasyPaisa and Crypto Options in Pakget
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAYMENT_METHODS.map((method) => (
                <div key={method.title} className="bg-[#0F1A2C] p-6 rounded-lg">
                  {"href" in method && method.href && method.logoSrc ? (
                    <a
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-4 inline-flex rounded-xl bg-white/95 p-2 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F80FF]"
                      aria-label={`Open official ${method.title} website`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={method.logoSrc}
                        alt={method.logoAlt}
                        width={method.logoWidth}
                        height={method.logoHeight}
                        className="h-10 w-auto object-contain sm:h-11"
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                  ) : null}
                  <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
                    {method.title}
                  </h3>
                  <p className="text-gray-300">{method.body}</p>
                  {"href" in method && method.href ? (
                    <p className="mt-3">
                      <a
                        href={method.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-accent"
                      >
                        Official {method.title} site
                      </a>
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            <p className="text-gray-300 mt-6">
              Prefer a focused wallet article? Read the{" "}
              <Link
                href="/blog/pakget-jazzcash-easypaisa-guide"
                className="text-accent hover:underline"
              >
                JazzCash and EasyPaisa guide
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              How to Add Money to Your Pakget Wallet
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-4">
              {DEPOSIT_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
              <PhoneScreenshot
                src={APP_UI_SHOTS.deposit.src}
                alt={APP_UI_SHOTS.deposit.alt}
                title={APP_UI_SHOTS.deposit.title}
                width={APP_UI_SHOTS.deposit.width}
                height={APP_UI_SHOTS.deposit.height}
              />
              <PhoneScreenshot
                src={APP_UI_SHOTS.depositCrypto.src}
                alt={APP_UI_SHOTS.depositCrypto.alt}
                title={APP_UI_SHOTS.depositCrypto.title}
                width={APP_UI_SHOTS.depositCrypto.width}
                height={APP_UI_SHOTS.depositCrypto.height}
              />
            </div>
            <p className="text-gray-300 mt-6">
              Full deposit screenshots and troubleshooting live on the{" "}
              <Link
                href="/deposit-money-in-pakget"
                className="text-accent hover:underline"
              >
                deposit money guide
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              How to Withdraw Winnings from Pakget
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-4">
              {WITHDRAW_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
              <PhoneScreenshot
                src={APP_UI_SHOTS.withdraw.src}
                alt={APP_UI_SHOTS.withdraw.alt}
                title={APP_UI_SHOTS.withdraw.title}
                width={APP_UI_SHOTS.withdraw.width}
                height={APP_UI_SHOTS.withdraw.height}
              />
              <PhoneScreenshot
                src={APP_UI_SHOTS.withdrawStatus.src}
                alt={APP_UI_SHOTS.withdrawStatus.alt}
                title={APP_UI_SHOTS.withdrawStatus.title}
                width={APP_UI_SHOTS.withdrawStatus.width}
                height={APP_UI_SHOTS.withdrawStatus.height}
              />
            </div>
            <p className="text-gray-300 mt-6">
              See limits, binding tips and cash-out checks on the{" "}
              <Link
                href="/withdraw-money-from-pakget"
                className="text-accent hover:underline"
              >
                withdrawal guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Practical Tips to Play Smarter on Pakget
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            What Changed in the Latest Pakget Version
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {WHATS_NEW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Pros and Cons of Using Pakget
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#0F1A2C] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
                Pros
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {PROS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0F1A2C] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
                Cons
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {CONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Safety Checks Before You Deposit on Pakget
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Download only from this site&apos;s official button, protect OTPs,
            and avoid sharing passwords in chats. Review withdrawal binding
            details with a small test cash-out before sending larger amounts.
            Real-money apps always carry risk, so set a budget and treat bonuses
            as optional value rather than guaranteed profit.
          </p>
          <p className="text-gray-300 leading-relaxed">
            For a fuller checklist, read{" "}
            <Link
              href="/blog/is-pakget-safe-pakistan"
              className="text-accent hover:underline"
            >
              Is Pakget safe in Pakistan?
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Contact Pakget Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0F1A2C] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
                In-App Support
              </h3>
              <p className="text-gray-300">
                Use the Support tab inside the app for deposit, login and
                withdrawal questions tied to your account ID.
              </p>
            </div>
            <div className="bg-[#0F1A2C] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
                Site Contact
              </h3>
              <p className="text-gray-300">
                For guide feedback on pakgetapk.com.pk, open the{" "}
                <Link href="/contact-us" className="text-accent hover:underline">
                  contact page
                </Link>
                .
              </p>
            </div>
            <div className="bg-[#0F1A2C] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
                FAQ First
              </h3>
              <p className="text-gray-300">
                Many wallet and install answers are already covered in the FAQ
                section below and inside the app help center.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#2F80FF]">
            Frequently Asked Questions about Pakget
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group bg-[#0F1A2C]/50 rounded-xl border border-gray-700 hover:border-[#2F80FF]/50 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <summary className="flex items-center justify-between p-4 cursor-pointer text-white font-medium hover:text-[#2F80FF] transition-colors">
                  {item.q}
                  <span className="transition group-open:rotate-180">
                    <svg
                      fill="none"
                      height="24"
                      shapeRendering="geometricPrecision"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-gray-300 border-t border-gray-700/50">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-12 pb-4 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Final Verdict on Pakget for Pakistan
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300">
              Pakget stands out when you want one Android APK with Aviator,
              local wallet support and active promo tools. Use the official
              download, finish account security steps, start with a controlled
              deposit, and lean on the dedicated deposit, withdraw and safety
              guides when you need detail. Play for entertainment first, keep
              limits clear, and Pakget becomes a clearer, more practical option
              than thin competitor pages that skip real wallet guidance.
            </p>
            <div className="flex justify-center pt-4">
              <DownloadButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
