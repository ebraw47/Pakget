import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
  preload: true,
});
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopWrapper from "@/components/ScrollToTopWrapper";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { MobileMenuProvider } from "@/components/MobileMenuProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#07111F",
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pakgetapk.com.pk"),
  title: {
    default: "Pakget APK Download Pakistan – Official Guide 2026",
    template: "%s | Pakget",
  },
  description:
    "Pakget 2026 – Download the official APK for Pakistan. Play Aviator and hot games, deposit with JazzCash, EasyPaisa or crypto, and withdraw real cash.",
  keywords: [
    "Pakget",
    "pakget download",
    "pakget apk",
    "pakget pakistan",
    "pakget app",
    "download pakget",
    "pakget real money",
    "pakget jazzcash",
    "pakget easypaisa",
    "pakget login",
    "pakget aviator",
    "pakget bonus",
    "Pakistan casino apk",
    "earning app pakistan",
    "Android gaming app 2026",
    "JazzCash gaming",
    "EasyPaisa gaming",
    "real money games Pakistan",
    "pakget for pc",
    "pakget invite",
  ],
  authors: [{ name: "Pakget Editorial" }],
  creator: "Pakget",
  publisher: "Pakget",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/favicon-128.png", type: "image/png", sizes: "128x128" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.webp", type: "image/webp", sizes: "64x64" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  verification: {
    google: "8a7c21f6e90a89ef",
  },
  alternates: {
    canonical: "https://pakgetapk.com.pk",
  },
  openGraph: {
    title: "Pakget APK Download Pakistan – Official Guide 2026",
    description:
      "Download Pakget APK for Pakistan. Aviator, hot games, JazzCash / EasyPaisa wallet play and invite rewards. Official 2026 guide.",
    url: "https://pakgetapk.com.pk",
    siteName: "Pakget",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://pakgetapk.com.pk/feature/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Pakget – Pakistan APK Download Guide",
      },
      {
        url: "https://pakgetapk.com.pk/feature/og-image-square.webp",
        width: 300,
        height: 300,
        alt: "Pakget – Pakistan APK Download Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pakget APK Download Pakistan – Official Guide 2026",
    description:
      "Download Pakget APK for Pakistan. Aviator, hot games & JazzCash / EasyPaisa wallet play.",
    creator: "@pakget",
    images: [
      {
        url: "https://pakgetapk.com.pk/feature/twitter-card.webp",
        width: 1200,
        height: 630,
        alt: "Pakget – Pakistan APK Download Guide",
      },
    ],
  },
  applicationName: "Pakget",
  category: "Gaming",
  classification: "Casino Gaming Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="64x64" />
        <link
          rel="icon"
          href="/favicon-192.png"
          type="image/png"
          sizes="192x192"
        />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
          sizes="180x180"
        />

        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {typeof process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID === "string" &&
          process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
          !/^G-XXXXXXXXXX$/i.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) && (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
                strategy="lazyOnload"
              />
              <Script id="google-analytics" strategy="lazyOnload">
                {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: false,
                  transport_type: 'beacon'
                });
              `}
              </Script>
            </>
          )}
      </head>
      <body
        className={`${poppins.className} antialiased bg-primary text-white min-h-screen flex flex-col`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(10, 16, 41, 0.4) 0%, rgba(6, 9, 31, 0.01) 90%)",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
        }}
        suppressHydrationWarning
      >
        <div className="stars-bg fixed inset-0 z-0 opacity-20"></div>
        <MobileMenuProvider>
          <Header />
          <main className="relative z-10">{children}</main>
          <Footer />
          <ScrollToTopWrapper />
        </MobileMenuProvider>
        <WebVitalsTracker />

        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Pakget",
              url: "https://pakgetapk.com.pk",
              logo: "https://pakgetapk.com.pk/pakget-header-logo.webp",
              description:
                "Pakget is a Pakistan-focused APK guide for Aviator, hot games and wallet play with JazzCash, EasyPaisa and crypto options.",
              sameAs: [
                "https://www.facebook.com/share/1FZ5yuR29e/?mibextid=wwXIfr",
              ],
            }),
          }}
        />

        <Script
          id="app-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Pakget",
              operatingSystem: "Android",
              applicationCategory: "GameApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "PKR",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
