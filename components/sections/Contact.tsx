import { ExternalLink } from 'lucide-react';
import { SOCIAL_LINKS } from '../../constants/data';

const primaryEmail = SOCIAL_LINKS.find((link) => link.name === 'EMAIL')?.displayName;

export const Contact = () => (
  <section className="py-10 animate-in slide-in-from-bottom-8 duration-700">
    <div className="grid md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <div>
          <h2 className="text-5xl font-black mb-4 tracking-tighter uppercase">Contact</h2>
          <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Initialize Communication</p>
        </div>

        <div className="space-y-4">
          {SOCIAL_LINKS.map((link) => {
            const isExternal = link.url.startsWith('http');

            return (
              <a
                key={link.name}
                href={link.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className="flex items-center justify-between border-b border-gray-900 py-4 group"
              >
                <div>
                  <p className="text-gray-600 font-mono text-xs tracking-[0.3em] uppercase group-hover:text-white transition-colors">
                    {link.name}
                  </p>
                  <p className="text-sm text-zinc-400 mt-1 group-hover:text-zinc-100 transition-colors">
                    {link.displayName}
                  </p>
                </div>
                <ExternalLink size={14} className="text-gray-800 group-hover:text-white transition-colors" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="bg-zinc-950 border border-gray-800 p-8 relative">
        <div className="absolute -top-3 left-4 bg-black px-2 text-[10px] font-mono text-gray-500 tracking-widest uppercase">Direct_Transmission</div>

        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm text-zinc-300 leading-relaxed">
              The fastest way to reach me is by email. If you have a project, collaboration, or role in mind, send a short note and I will follow up from there.
            </p>
            {primaryEmail ? (
              <a
                href={`mailto:${primaryEmail}?subject=Project%20Inquiry&body=Hello%20Arnold%2C%0A%0AI%20would%20like%20to%20talk%20about...`}
                className="inline-flex items-center justify-center w-full border border-white py-4 font-mono font-bold text-xs uppercase hover:bg-white hover:text-black transition-all"
              >
                Send_Email
              </a>
            ) : null}
          </div>

          <div className="border border-gray-800 bg-black/40 p-4">
            <p className="text-[10px] font-mono text-gray-500 tracking-[0.3em] uppercase mb-2">Message_Format</p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Include your name, the kind of work you need, your timeline, and any important links or references.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
