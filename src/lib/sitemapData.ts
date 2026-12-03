import { BLOG_POSTS } from "@/content/blog-posts";

export const SITE_URL = "https://pakgetapk.com.pk";
const LAST_MODIFIED = "2026-12-01";

export type SitemapImage = {
  path: string;
  title: string;
  caption: string;
};

export type SitemapPage = {
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: SitemapImage[];
};

const corePages: SitemapPage[] = [
  {
    path: "/",
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 1,
    images: [
      {
        path: "/pakget-logo.webp",
        title: "Pakget official brand artwork",
        caption: "Official Pakget brand artwork for Pakistan APK guide",
      },
      {
        path: "/pakgetapk-game-regsiter.webp",
        title: "Pakget registration screen",
        caption: "Pakget Android registration screen for mobile signup",
      },
      {
        path: "/pakgetapk-game-login.webp",
        title: "Pakget login screen",
        caption: "Pakget login screen for returning Pakistani users",
      },
      {
        path: "/pakgetapk-slide-mystery-bonus.webp",
        title: "Pakget mystery bonus promo",
        caption: "Mystery bonus banner for Pakgetapk.com.pk campaigns",
      },
      {
        path: "/pakgetapk-slide-invite-friends.webp",
        title: "Pakget invite friends promo",
        caption: "Invite friends banner for Pakgetapk.com.pk referral rewards",
      },
      {
        path: "/pakgetapk-game-deposit_1.webp",
        title: "Pakget deposit screen",
        caption: "Pakget deposit screen with local wallet options",
      },
      {
        path: "/pakgetapk-game-withdrawl.webp",
        title: "Pakget withdraw screen",
        caption: "Pakget withdrawal screen for JazzCash and EasyPaisa",
      },
    ],
  },
  {
    path: "/download-pakget",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/pakgetapk-game-regsiter.webp",
        title: "Download Pakget APK",
        caption: "Pakget registration artwork used on the download page",
      },
    ],
  },
  {
    path: "/deposit-money-in-pakget",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/pakgetapk-game-deposit_1.webp",
        title: "Deposit money in Pakget",
        caption: "Pakget deposit and wallet artwork",
      },
    ],
  },
  {
    path: "/withdraw-money-from-pakget",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/pakgetapk-game-withdrawl.webp",
        title: "Withdraw money from Pakget",
        caption: "Pakget withdrawal artwork for cash-out guides",
      },
    ],
  },
  {
    path: "/pakget-for-pc",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [
      {
        path: "/pakgetapk-slide-aviator.webp",
        title: "Pakget for PC",
        caption: "Pakgetapk.com.pk Aviator banner for PC emulator play",
      },
    ],
  },
  {
    path: "/about-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [
      {
        path: "/pakget-logo.webp",
        title: "About the Pakget APK guide",
        caption: "Pakget brand artwork used by the independent APK guide",
      },
    ],
  },
  {
    path: "/blog",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/contact-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/privacy",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/disclaimer",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
];

const blogImages: Record<string, SitemapImage[]> = {
  "pakget-registration-login-guide": [
    {
      path: "/pakgetapk-game-login.webp",
      title: "Pakget registration and login",
      caption: "Pakget login screen used for account and login articles",
    },
  ],
  "pakget-bonuses-invite-redeem-guide": [
    {
      path: "/pakgetapk-slide-mystery-bonus.webp",
      title: "Pakget bonuses and invite rewards",
      caption: "Pakgetapk.com.pk mystery bonus banner for bonus and referral guides",
    },
  ],
  "is-pakget-safe-pakistan": [
    {
      path: "/pakgetapk-game-regsiter.webp",
      title: "Pakget safety checks",
      caption: "Pakget registration artwork used when reviewing safety topics",
    },
  ],
  "pakget-jazzcash-easypaisa-guide": [
    {
      path: "/pakgetapk-game-deposit_1.webp",
      title: "Pakget JazzCash and EasyPaisa",
      caption: "Pakget deposit artwork for JazzCash and EasyPaisa guide",
    },
  ],
  "how-to-install-apk-xapk-obb-android": [
    {
      path: "/pakgetapk-game-regsiter.webp",
      title: "Install APK XAPK OBB on Android",
      caption: "Pakget registration artwork for Android install guides",
    },
  ],
  "fix-app-not-installed-apk-errors": [
    {
      path: "/pakgetapk-game-login.webp",
      title: "Fix App Not Installed errors",
      caption: "Pakget login artwork for APK troubleshooting guides",
    },
  ],
  "check-apk-file-safe-before-installing": [
    {
      path: "/pakgetapk-game-regsiter.webp",
      title: "Check if an APK is safe",
      caption: "Pakget artwork for APK safety checklist articles",
    },
  ],
  "best-settings-fix-lag-boost-fps-android": [
    {
      path: "/pakgetapk-slide-aviator.webp",
      title: "Fix lag and boost FPS",
      caption: "Pakget Aviator banner for Android performance guides",
    },
  ],
  "pakget-beginners-guide-controls-modes-progression": [
    {
      path: "/pakgetapk-slide-aviator.webp",
      title: "Pakget beginner controls guide",
      caption: "Pakget Aviator banner for beginner progression guides",
    },
  ],
  "pakget-latest-update-patch-notes": [
    {
      path: "/pakgetapk-slide-mystery-bonus.webp",
      title: "Pakget latest update patch notes",
      caption: "Pakget promo banner for update verification guides",
    },
  ],
  "latest-version-vs-older-versions-download": [
    {
      path: "/pakget-logo.webp",
      title: "Latest vs older Pakget versions",
      caption: "Pakget logo for version comparison articles",
    },
  ],
  "account-safety-guide-save-progress-avoid-bans": [
    {
      path: "/pakgetapk-game-login.webp",
      title: "Account safety and ban prevention",
      caption: "Pakget login artwork for account safety guides",
    },
  ],
};

const blogPages: SitemapPage[] = BLOG_POSTS.map((post) => ({
  path: `/blog/${post.slug}`,
  lastModified: post.modified,
  changeFrequency: "monthly" as const,
  priority: 0.7,
  images: blogImages[post.slug],
}));

export const SITEMAP_PAGES = [...corePages, ...blogPages];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
