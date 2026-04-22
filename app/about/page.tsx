import Link from 'next/link';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { services, site, skills } from '../../lib/content';

export const metadata = {
  title: 'About',
  description: 'Background, capabilities, and the way Arnold Ocansey approaches product, engineering, and design work.',
};

export default function AboutPage() {
  return (
    <div className="space-y-16 py-10">
      <SectionHeading
        eyebrow="About"
        title="A portfolio shaped by both engineering discipline and visual communication."
        description="I like solving practical problems with a combination of system thinking, interface design, and careful implementation."
      />

      <section className="grid gap-8 lg:grid-cols-[1.15fr,0.85fr]">
        <div className="space-y-6 text-base leading-8 text-stone-300">
          <p>
            My work tends to sit where structure and usability meet. I enjoy building products that need to be dependable, understandable, and calm under real-world use.
          </p>
          <p>
            That means I care about the details behind the interface: information hierarchy, team workflows, technical maintainability, and the small decisions that make software easier to trust.
          </p>
          <p>
            I also bring a graphic design background into the work, which helps me think about rhythm, contrast, storytelling, and how a product should feel beyond pure function.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Snapshot</p>
          <div className="mt-6 space-y-4 text-sm text-stone-300">
            <p><span className="text-stone-500">Location:</span> {site.location}</p>
            <p><span className="text-stone-500">Focus:</span> product interfaces, internal tools, dashboards, and design systems</p>
            <p><span className="text-stone-500">Available for:</span> freelance work, collaboration, and engineering opportunities</p>
            <p><span className="text-stone-500">Contact:</span> {site.email}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Services"
            title="What I can help with"
            description="From early concepts to shipped product surfaces, I work across design and engineering where that overlap adds value."
          />
          <div className="grid gap-3">
            {services.map((service) => (
              <div key={service} className="rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-sm text-stone-200">
                {service}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <SectionHeading
            eyebrow="Stack"
            title="Tools and strengths"
            description="The portfolio mixes product-oriented frontend work, backend workflow systems, and visual design thinking."
          />
          <div className="grid gap-4">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.35em] text-stone-500">{group}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-200">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(251,191,36,0.18),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Next step</p>
            <h2 className="font-serif text-3xl text-white">If you have a product, redesign, or workflow problem to solve, let’s talk.</h2>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-950 transition hover:bg-amber-100"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}
