import { Metadata } from 'next';
import Link from 'next/link';
import { DOWNLOAD_URL, SITE_URL, BRAND_NAME } from '@/content/home';
import PhoneScreenshot from '@/components/PhoneScreenshot';

const PAGE_URL = `${SITE_URL}/download-pakget`;
const OG_IMAGE = `${SITE_URL}/feature/og-image.webp`;

export const metadata: Metadata = {
  title: 'Download Pakget APK Free for Android Pakistan 2026',
  description:
    'Get the official Pakget APK for Android in Pakistan from pakgetapk.com.pk. JazzCash and EasyPaisa wallet support, Aviator, slots, and live lobby games.',
  keywords: [
    'Download Pakget',
    'Pakget APK download',
    'Pakget Android',
    'pakget pakistan apk',
    'Pakget latest version',
    'pakgetapk.com.pk download',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Download Pakget APK for Android Pakistan',
    description:
      'Official Pakget APK download from pakgetapk.com.pk. Aviator, slots, cards, and JazzCash & EasyPaisa wallet play.',
    url: PAGE_URL,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Download Pakget APK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Download Pakget APK for Android Pakistan',
    description:
      'Official Pakget APK download. Aviator, slots, cards, and JazzCash & EasyPaisa wallet support.',
    images: [OG_IMAGE],
  },
};

export default function DownloadPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: BRAND_NAME,
    operatingSystem: 'Android 5.0+',
    applicationCategory: 'GameApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'PKR',
      availability: 'https://schema.org/InStock',
    },
    downloadUrl: DOWNLOAD_URL,
    softwareVersion: 'Latest 2026 build',
    fileSize: '12MB',
    datePublished: '2026-12-01',
    description:
      'Official Pakget APK for Android in Pakistan. Compact install with JazzCash, EasyPaisa, and crypto deposit options, Aviator, slots, and live lobby games.',
    screenshot: [
      `${SITE_URL}/pakgetapk-slide-aviator.webp`,
      `${SITE_URL}/pakgetapk-game-regsiter.webp`,
      `${SITE_URL}/pakgetapk-game-login.webp`,
      `${SITE_URL}/pakget-logo.webp`,
    ],
    image: `${SITE_URL}/pakget-logo.webp`,
    author: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
    },
    inLanguage: ['en', 'ur'],
    countriesSupported: 'PK',
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Download Pakget',
                item: PAGE_URL,
              },
            ],
          }),
        }}
      />

      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Official </span>
            <span className="text-[#2F80FF]">Pakget APK</span>
            <span className="text-white"> Download</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            Android Pakistan · Official 2026 build
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            <Link href="/" className="text-accent hover:underline font-semibold">
              {BRAND_NAME}
            </Link>{' '}
            packs Aviator, slots, card tables, and live-style titles into one
            lightweight Android APK built for Pakistani wallet users. Use the
            button below to grab the current official file from{' '}
            <strong className="text-white">pakgetapk.com.pk</strong> instead of
            random renamed copies on third-party APK sites. Play responsibly—
            outcomes vary and balances can go down.
          </p>
        </div>

        <div className="flex justify-center my-12">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center px-12 py-6 text-white font-bold text-xl rounded-full border-2 border-[#3B9EFF] hover:bg-[#3B9EFF]/10 transition-all group shadow-2xl"
          >
            <span className="mr-4">DOWNLOAD NOW</span>
            <div className="bg-[#1E6FFF] rounded-full p-3 group-hover:scale-110 transition-transform">
              <svg
                className="w-6 h-6"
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
        </div>

        <div className="flex justify-center mb-8">
          <span className="bg-[#0F1A2C] text-[#4ade80] px-6 py-2 rounded-full text-sm font-semibold">
            ⚡ Fast APK Download
          </span>
        </div>

        <PhoneScreenshot
          src="/pakgetapk-slide-aviator.webp"
          alt="Pakgetapk.com.pk Aviator promo after installing the Android APK in Pakistan"
          title="Pakget Aviator banner after APK installation"
          width={1024}
          height={236}
          priority
          className="mb-12"
        />
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-info">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#2F80FF] text-center">
          APK File Snapshot
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                <tr className="bg-[#0F1A2C]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    App Name
                  </td>
                  <td className="py-4 px-6 text-left text-white">{BRAND_NAME}</td>
                </tr>
                <tr className="bg-[#07111F]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Version
                  </td>
                  <td className="py-4 px-6 text-left text-white">
                    Latest 2026 build
                  </td>
                </tr>
                <tr className="bg-[#0F1A2C]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Size
                  </td>
                  <td className="py-4 px-6 text-left text-white">About 12MB</td>
                </tr>
                <tr className="bg-[#07111F]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Required OS
                  </td>
                  <td className="py-4 px-6 text-left text-white">Android 5.0+</td>
                </tr>
                <tr className="bg-[#0F1A2C]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Update
                  </td>
                  <td className="py-4 px-6 text-left text-white">December 2026</td>
                </tr>
                <tr className="bg-[#07111F]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Price
                  </td>
                  <td className="py-4 px-6 text-left text-white">Free (0 PKR)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn bg-transparent hover:bg-[#3B9EFF]/10 text-white font-bold py-4 px-8 rounded-full inline-flex items-center transition-all shadow-lg hover:shadow-xl border-2 border-[#3B9EFF]"
          >
            <span className="text-lg">DOWNLOAD NOW</span>
            <div className="download-icon ml-2 bg-[#1E6FFF] rounded-full p-2">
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
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-steps">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#2F80FF] text-center">
            Install Pakget on Android in Four Steps
          </h2>

          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-[#0F1A2C] rounded-lg p-6 border-l-4 border-[#2F80FF]">
              <h3 className="text-xl font-bold text-[#2F80FF] mb-3">
                Step 1: Save the Official APK
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Tap Download Now on this page and wait until the Pakget package
                finishes saving. Stick to{' '}
                <Link href="/download-pakget" className="text-accent hover:underline">
                  pakgetapk.com.pk
                </Link>{' '}
                so you avoid clone files with similar names on third-party APK
                folders.
              </p>
            </div>

            <div className="bg-[#0F1A2C] rounded-lg p-6 border-l-4 border-[#4ade80]">
              <h3 className="text-xl font-bold text-[#4ade80] mb-3">
                Step 2: Allow Browser Installs
              </h3>
              <p className="text-gray-300 leading-relaxed">
                If Android blocks the file, open Settings → Apps → Special app
                access → Install unknown apps and enable your browser. This
                one-time permission is normal for APK files outside the Play
                Store.
              </p>
            </div>

            <div className="bg-[#0F1A2C] rounded-lg p-6 border-l-4 border-[#60a5fa]">
              <h3 className="text-xl font-bold text-[#60a5fa] mb-3">
                Step 3: Run the Installer
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Open the downloaded APK from your notification shade or Downloads
                folder, then confirm Install. The compact package usually
                completes within a minute on mid-range phones common in Pakistan.
              </p>
            </div>

            <div className="bg-[#0F1A2C] rounded-lg p-6 border-l-4 border-[#1E6FFF]">
              <h3 className="text-xl font-bold text-[#1E6FFF] mb-3">
                Step 4: Register and Explore the Lobby
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Launch Pakget, verify your mobile number with OTP, and browse
                Home, Promo and Wallet tabs. Start with lower stakes until you
                understand table speed, then fund your wallet through JazzCash or
                EasyPaisa when you are ready. See our{' '}
                <Link
                  href="/blog/pakget-registration-login-guide"
                  className="text-accent hover:underline"
                >
                  registration guide
                </Link>{' '}
                for account setup tips.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
            <PhoneScreenshot
              src="/pakgetapk-game-regsiter.webp"
              alt="Pakget account registration screen on Android"
              title="Pakget registration screen"
              width={960}
              height={1508}
            />
            <PhoneScreenshot
              src="/pakgetapk-game-login.webp"
              alt="Pakget login screen with mobile account access"
              title="Pakget login screen"
              width={651}
              height={1024}
            />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#2F80FF] text-center">
          What You Get After Install
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
              Real Wallet Balance
            </h3>
            <p className="text-gray-300">
              Play with a live PKR balance that can rise or fall depending on your
              sessions—never treat play as guaranteed income.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
              Full Game Lobby
            </h3>
            <p className="text-gray-300">
              Aviator, cards, slots, fishing, and mini games sit inside one APK
              instead of separate installs.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
              Local Wallet Cash-Out
            </h3>
            <p className="text-gray-300">
              Withdraw through JazzCash and EasyPaisa paths many Pakistani players
              already use daily.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
              Promo &amp; Invite Hub
            </h3>
            <p className="text-gray-300">
              Recharge rebates and invite rewards appear inside the Promo tab—read
              terms before you deposit.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
              Account Safety Tools
            </h3>
            <p className="text-gray-300">
              Security center options and withdrawal binding help protect your
              wallet before larger deposits.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-3 text-[#2F80FF]">
              Light Daily Use
            </h3>
            <p className="text-gray-300">
              The small package and clear menus suit short sessions on everyday
              Android phones.
            </p>
          </div>
        </div>

        <p className="text-center text-gray-400 mt-8 max-w-2xl mx-auto text-sm">
          Need help funding or cashing out? Read{' '}
          <Link href="/deposit-money-in-pakget" className="text-accent hover:underline">
            deposit
          </Link>{' '}
          and{' '}
          <Link href="/withdraw-money-from-pakget" className="text-accent hover:underline">
            withdraw
          </Link>{' '}
          guides, or play on desktop via our{' '}
          <Link href="/pakget-for-pc" className="text-accent hover:underline">
            PC emulator guide
          </Link>
          .
        </p>
      </section>

      <section className="pt-6 pb-8 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <Link
          href="/"
          className="text-[#3B9EFF] hover:text-[#3B9EFF] font-medium transition-colors"
        >
          ← Back to Home
        </Link>
      </section>
    </article>
  );
}