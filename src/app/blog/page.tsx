import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/content/blog-posts";

export const metadata: Metadata = {
  title: "Pakget Blog: APK Install, Account, Payment & Safety Guides",
  description:
    "Original Pakget guides for Pakistan: APK install and safety, lag fixes, beginner controls, updates, registration, bonuses, JazzCash/EasyPaisa, and account security.",
  keywords: [
    "Pakget blog",
    "Pakget registration",
    "Pakget login",
    "Pakget deposit",
    "Pakget withdrawal",
    "Pakget bonuses",
    "Pakget safety Pakistan",
    "pakget jazzcash easypaisa",
  ],
  alternates: {
    canonical: "https://pakgetapk.com.pk/blog",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://pakgetapk.com.pk/blog",
    title: "Pakget Blog: Original Guides for Pakistan",
    description:
      "Original account, payment, bonus, and safety guides researched for Pakget users in Pakistan.",
    images: [
      {
        url: "https://pakgetapk.com.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Pakget blog guides for Pakistan",
      },
    ],
  },
};

export default function BlogPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-accent">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-300" aria-current="page">
            Blog
          </li>
        </ol>
      </nav>

      <header className="mx-auto mb-10 max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
          Original Pakget guides
        </p>
        <h1 className="mb-4 text-3xl font-bold text-accent md:text-5xl">
          Pakget Blog
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-gray-300">
          Focused guides for Pakistani users: APK install and safety, performance
          tips, beginner lobby controls, update checks, account setup, promos,
          JazzCash and EasyPaisa payments, and responsible play. No guide
          promises guaranteed winnings.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {BLOG_POSTS.map((post, index) => (
          <article
            key={post.slug}
            className={`rounded-2xl bg-[#0F1A2C] p-7 transition hover:-translate-y-1 hover:shadow-xl ${
              index === 0
                ? "border-2 border-[#2F80FF]"
                : "border-2 border-gray-700 hover:border-accent"
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {index === 0 && (
                <span className="rounded-full bg-[#2F80FF] px-3 py-1 text-xs font-bold text-[#07111F]">
                  FEATURED
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                {post.category}
              </span>
            </div>
            <h2 className="mb-4 text-2xl font-bold leading-tight text-white">
              {post.title}
            </h2>
            <p className="mb-5 leading-7 text-gray-300">{post.summary}</p>
            <div className="mb-5 flex flex-wrap gap-2 text-sm text-gray-400">
              <time dateTime={post.published}>July 19, 2026</time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold text-accent hover:underline"
            >
              Read guide →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
