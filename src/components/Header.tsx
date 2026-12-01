'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import MobileNavigation from './MobileNavigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/download-pakget', label: 'Download' },
  { href: '/deposit-money-in-pakget', label: 'Deposit' },
  { href: '/withdraw-money-from-pakget', label: 'Withdraw' },
  { href: '/pakget-for-pc', label: 'PC Version' },
  { href: '/about-us', label: 'About Us' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact-us', label: 'Contact Us' },
];

export default function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="bg-primary py-2.5 px-4 md:py-3 md:px-8 sticky top-0 z-30 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center gap-3 md:gap-6">
        <Link
          href="/"
          className="flex items-center min-w-0 flex-1 md:flex-none md:shrink-0"
        >
          <Image
            src="/pakget-header-logo.webp"
            alt="PakGetAPK.com.pk"
            width={990}
            height={121}
            className="h-4 w-auto max-w-[min(48vw,140px)] object-contain object-left sm:h-[18px] sm:max-w-[160px] md:h-5 md:max-w-[180px] lg:h-6 lg:max-w-[200px]"
            priority={true}
            fetchPriority="high"
            sizes="(max-width: 640px) 140px, (max-width: 768px) 160px, (max-width: 1024px) 180px, 200px"
          />
        </Link>

        <nav className="hidden md:flex space-x-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative font-medium transition-colors pb-1 group ${
                isActive(href)
                  ? 'text-accent'
                  : 'text-white hover:text-accent'
              }`}
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-accent rounded-full transition-all duration-300 ${
                  isActive(href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}
