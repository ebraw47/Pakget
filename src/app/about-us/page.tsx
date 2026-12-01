import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { DOWNLOAD_URL, FACEBOOK_URL, SITE_URL, BRAND_NAME } from '@/content/home';

export const metadata: Metadata = {
  title: 'About Pakget - Pakistan APK Guide for Casino & Sports',
  description: 'Learn about pakgetapk.com.pk, the independent Pakget APK guide for Pakistan covering slots, live casino, sports, JazzCash and EasyPaisa.',
  keywords: ['Pakget about', 'about us', 'Pakget Pakistan', 'Pakget history', 'casino apk guide', 'slots', 'live casino'],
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
    canonical: "https://pakgetapk.com.pk/about-us",
  },
  openGraph: {
    title: 'About Pakget - Pakistan APK Guide for Casino & Sports',
    description: 'Learn about pakgetapk.com.pk, the independent Pakget APK guide for Pakistan with slots, live casino and local wallet help.',
    url: "https://pakgetapk.com.pk/about-us",
    siteName: "Pakget",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://pakgetapk.com.pk/pakget-logo.webp",
        width: 300,
        height: 300,
        alt: "Pakget official logo used by the independent APK guide",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'About Pakget - Pakistan APK Guide for Casino & Sports',
    description: 'Learn about pakgetapk.com.pk, the independent Pakget APK guide for Pakistan with slots, live casino and local wallet help.',
    images: ["https://pakgetapk.com.pk/pakget-logo.webp"],
  },
};

export default function AboutPage() {
  return (
    <article className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About Us</h1>
          </div>
          
          {/* Main Content */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 lg:gap-20 mb-8">
              <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center md:justify-start">
                <Link href="/" className="block">
                  <div className="relative w-full max-w-[320px] mx-auto md:mx-0 rounded-2xl overflow-hidden bg-black p-6">
                    <Image 
                      src="/pakget-header-logo.webp" 
                      alt="PakGetAPK.com.pk official logo"
                      title="About the Pakget APK guide"
                      width={990}
                      height={121}
                      sizes="(max-width: 768px) 280px, 320px"
                      className="object-contain w-full h-auto"
                      priority
                    />
                  </div>
                </Link>
              </div>
              <div className="md:w-2/3 md:pl-4 lg:pl-6">
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    <a href={SITE_URL} className="text-accent hover:text-accent font-semibold" target="_blank" rel="noopener noreferrer">pakgetapk.com.pk</a> is an independent guide site for the <Link href="/" className="text-accent hover:underline font-semibold">{BRAND_NAME}</Link> Android APK used by Pakistani players. We publish download steps, JazzCash and EasyPaisa wallet guides, promo explainers and safety tips—not the app developer itself. <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">Download the official APK</a> when you are ready to install on your phone or emulator.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Our pages focus on practical how-to content: verified download links, deposit and withdrawal walkthroughs, and responsible-play reminders because real-money balances can go down as well as up.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Our Aim Section */}
          <div className="bg-gradient-to-r from-[#1E6FFF] to-[#3B9EFF] rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white text-center">What We Publish</h2>
            <p className="text-lg md:text-xl text-white leading-relaxed text-center">
              We keep guides current when APK versions, payment screens or promo tabs change, and we answer common wallet questions in plain English for Pakistani readers. For anything not covered here, reach us through the <Link href="/contact-us" className="underline hover:text-blue-100 font-semibold">contact page</Link>.
            </p>
          </div>
          
          {/* Contact CTA */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Have Questions?</h2>
            <p className="text-gray-300 mb-6 text-lg">
              We're here to help! Contact our team for any information or queries about Pakget.
            </p>
            <Link 
              href="/contact-us" 
              className="inline-block bg-accent hover:bg-accent/90 text-primary font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <Script
        id="about-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "Pakget",
              "alternateName": "Pakget APK",
              "url": "https://pakgetapk.com.pk",
              "logo": "https://pakgetapk.com.pk/pakget-logo.webp",
              "description": "Independent guide site for the Pakget Android APK in Pakistan, covering downloads, JazzCash and EasyPaisa wallet guides, and responsible-play information.",
              "foundingDate": "2024",
              "foundingLocation": {
                "@type": "Country",
                "name": "Pakistan"
              },
              "sameAs": [
                FACEBOOK_URL
              ],
              "founder": {
                "@type": "Person",
                "name": "Pakget Guide Team"
              }
            },
            "about": {
              "@type": "Thing",
              "name": "Card Gaming Platform",
              "description": "Online card gaming platform with real cash rewards serving Pakistani users"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://pakgetapk.com.pk/about-us"
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://pakgetapk.com.pk" },
              { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://pakgetapk.com.pk/about-us" }
            ]
          })
        }}
      />
    </article>
  );
} 