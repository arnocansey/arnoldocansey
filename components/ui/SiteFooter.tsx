import Link from 'next/link';
import { navigation, site, socialLinks } from '../../lib/content';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.2fr,0.8fr,0.8fr]">
        <div className="space-y-4">
          <p className="font-serif text-2xl text-white">{site.name}</p>
          <p className="max-w-md text-sm leading-7 text-stone-300">{site.longDescription}</p>
          <p className="text-sm text-stone-400">{site.availability}</p>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-stone-500">Navigate</p>
          <div className="space-y-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="block text-sm text-stone-300 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-stone-500">Connect</p>
          <div className="space-y-3">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="block text-sm text-stone-300 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
