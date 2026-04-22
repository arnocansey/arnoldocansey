import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug, projects } from '../../../lib/content';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-12 py-10">
      <div className="space-y-6">
        <Link href="/projects" className="text-sm text-stone-400 transition hover:text-white">
          Back to projects
        </Link>
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-stone-500">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h1 className="max-w-4xl font-serif text-5xl leading-tight text-white sm:text-6xl">{project.title}</h1>
        <p className="max-w-3xl text-lg leading-8 text-stone-300">{project.summary}</p>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/30">
        <Image
          src={project.image}
          alt={`${project.title} hero preview`}
          width={1600}
          height={900}
          className="h-auto w-full object-cover"
          priority
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Role</p>
          <p className="mt-4 text-sm leading-7 text-stone-200">{project.role}</p>
        </div>
        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Stack</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-200">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Links</p>
          <div className="mt-4 space-y-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="block text-sm text-stone-200 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Challenge</p>
          <p className="mt-4 text-sm leading-8 text-stone-300">{project.challenge}</p>
        </section>
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Solution</p>
          <p className="mt-4 text-sm leading-8 text-stone-300">{project.solution}</p>
        </section>
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Outcome</p>
          <p className="mt-4 text-sm leading-8 text-stone-300">{project.impact}</p>
        </section>
      </div>

      <section className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.15),_transparent_45%),rgba(255,255,255,0.04)] p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Case-study note</p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-stone-300">
          This portfolio version focuses on clarity over exhaustive documentation. As more screenshots, shipped links, and approved client details become available, each project page can expand into a deeper case study.
        </p>
      </section>
    </article>
  );
}
