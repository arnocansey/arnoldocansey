'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation, site } from '../../lib/content';

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#120f0d]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-3 text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-amber-300/30 bg-amber-300/10 font-mono text-sm uppercase tracking-[0.2em]">
            {site.shortName}
          </span>
          <span>
            <span className="block font-serif text-xl">{site.name}</span>
            <span className="block text-xs uppercase tracking-[0.35em] text-stone-400">{site.title}</span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          {navigation.map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.25em] transition ${
                  active
                    ? 'bg-white text-stone-950'
                    : 'border border-white/10 text-stone-300 hover:border-amber-300/40 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={site.resumeFile}
            className="rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-amber-100 transition hover:bg-amber-300/20"
          >
            Resume
          </Link>
        </nav>
      </div>
    </header>
  );
}
