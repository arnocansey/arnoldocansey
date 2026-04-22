import { ContactForm } from '../../components/contact/ContactForm';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { site, socialLinks } from '../../lib/content';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Arnold Ocansey for freelance work, collaborations, and engineering opportunities.',
};

export default function ContactPage() {
  return (
    <div className="grid gap-10 py-10 lg:grid-cols-[0.9fr,1.1fr]">
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s talk about the next build."
          description="Share a project, a role, or a collaboration idea. The form creates a ready-to-send message and also gives you a direct email fallback."
        />

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Direct contact</p>
          <div className="mt-5 space-y-4 text-sm text-stone-300">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="block transition hover:text-white"
              >
                {link.label}: {link.href.replace('mailto:', '')}
              </a>
            ))}
            <p>Availability: {site.availability}</p>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}
