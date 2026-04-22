import Link from 'next/link';
import { JsonLd } from '../components/seo/JsonLd';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProjectCard } from '../components/ui/ProjectCard';
import { blogPosts, getFeaturedProjects, services, site, skills, testimonials } from '../lib/content';

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const latestPosts = blogPosts.slice(0, 2);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          jobTitle: site.title,
          description: site.description,
          email: site.email,
          address: site.location,
          url: process.env.NEXT_PUBLIC_SITE_URL ?? site.website,
        }}
      />

      <section className="grid gap-10 pb-16 pt-10 md:grid-cols-[1.1fr,0.9fr] md:items-end">
        <div className="space-y-8">
          <p className="text-xs uppercase tracking-[0.4em] text-amber-300/80">Selected work and product thinking</p>
          <div className="space-y-6">
            <h1 className="max-w-4xl font-serif text-5xl leading-none text-white sm:text-7xl">
              Building practical digital products with strong structure and visual clarity.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-stone-300">{site.longDescription}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-950 transition hover:bg-amber-100"
            >
              Explore Projects
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:border-amber-300/50 hover:text-amber-100"
            >
              Start a Conversation
            </Link>
            <Link
              href={site.resumeFile}
              className="rounded-full border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-300 transition hover:border-white/40 hover:text-white"
            >
              Download Resume
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.22),_transparent_42%),linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Base</p>
              <p className="mt-2 text-lg text-white">{site.location}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Availability</p>
              <p className="mt-2 text-lg text-white">Open for new work</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Focus</p>
              <p className="mt-2 text-lg text-white">Web apps, systems, visual design</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Approach</p>
              <p className="mt-2 text-lg text-white">Clear, dependable, detail-driven</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-10 py-16">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects shaped around clarity, usability, and execution."
          description="A mix of product engineering and visual design work focused on solving real workflow and communication problems."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="grid gap-10 py-16 lg:grid-cols-[0.95fr,1.05fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Capabilities"
            title="Full stack delivery with a designer&apos;s eye."
            description="I enjoy the overlap between structure and storytelling: getting the system right while making the experience feel deliberate."
          />
          <div className="grid gap-3">
            {services.map((service) => (
              <div key={service} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-stone-200">
                {service}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="rounded-[2rem] border border-white/10 bg-black/20 p-6">
              <p className="text-xs uppercase tracking-[0.35em] text-stone-500">{group}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 py-16 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Writing"
            title="Short notes on product thinking, design systems, and shipping work."
            description="A small journal for lessons, process notes, and the thinking behind the work."
          />
          <div className="grid gap-4">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition hover:border-amber-300/30"
              >
                <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                  <span>{post.publishedAt}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-white">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-300">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Social proof</p>
          {testimonials.map((item) => (
            <blockquote key={item.quote} className="space-y-4">
              <p className="font-serif text-2xl leading-9 text-white">&ldquo;{item.quote}&rdquo;</p>
              <footer className="text-sm text-stone-400">
                {item.author} | {item.role}
              </footer>
            </blockquote>
          ))}
          <p className="text-sm leading-7 text-stone-300">
            I would rather show credible work than invent polished claims. More client-facing case studies and endorsements can be added as they are cleared for publication.
          </p>
        </div>
      </section>
    </>
  );
}
