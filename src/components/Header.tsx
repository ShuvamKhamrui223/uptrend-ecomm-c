'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useReservation } from '@/context/ReservationContext';
import { STORE_INFO } from '@/data/products';
import { AdminLink } from './AccountLinks';
import { Show, SignInButton, UserButton } from '@clerk/nextjs';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#collection', label: 'Collection' },
  { href: '/catalog', label: 'Categories' },
  { href: '/products/court-low-sneaker', label: 'Featured' },
  { href: '/cart', label: 'Pickup Info' },
] as const;

export function Header() {
  const pathname = usePathname();
  const { totalCount, maxItems, openDrawer } = useReservation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-light-surface border-b border-light-outline-variant/70">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-xl font-extrabold tracking-tight text-light-primary shrink-0"
          aria-label="northward home"
        >
          {STORE_INFO.shortMark}
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : !link.href.includes('#') && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors duration-150 whitespace-nowrap ${isActive
                    ? 'font-semibold text-light-primary'
                    : 'font-normal text-light-on-surface-variant hover:text-light-primary'
                  }`}
              >
                {link.label}
              </Link>
            );
          })}

<Show when={'signed-in'}>
  <Link href={'/orders'}
              className="py-2 text-sm font-medium text-light-on-surface hover:text-light-primary border-b border-light-outline-variant/40 last:border-b-0"
  >Orders
  </Link>
</Show>
        </nav>
          <AdminLink />

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold transition-colors duration-150 hover:bg-light-primary-container"
            aria-label={`Open reservation bag (${totalCount} of ${maxItems} items)`}
          >
            <span>bag</span>
            <span className="font-mono tabular-nums">
              {totalCount}/{maxItems}
            </span>
            <span className="w-6 h-6 rounded-full bg-light-on-primary text-light-primary flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <Show when={'signed-in'}>

            <UserButton />
          </Show>
          <Show when={'signed-out'}>
            <SignInButton><p className="text-sm text-primary px-4 user-none">Sign in </p>

            </SignInButton>
          </Show>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-3 flex flex-col gap-2"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-medium text-light-on-surface hover:text-light-primary border-b border-light-outline-variant/40 last:border-b-0"
            >
              {link.label}
            </Link>
          ))}
<Show when={'signed-in'}>
  <Link href={'/orders'}
              className="py-2 text-sm font-medium text-light-on-surface hover:text-light-primary border-b border-light-outline-variant/40 last:border-b-0"
  >Orders
  </Link>
</Show>
          <AdminLink />

        </nav>
      )}
    </header>
  );
}
