import Image from 'next/image';
import Link from 'next/link';
import type { ProjectItem } from '../../lib/content';

const categoryStyles = {
  web: 'bg-cyan-400/10 text-cyan-200 ring-cyan-300/20',
  design: 'bg-amber-400/10 text-amber-200 ring-amber-300/20',
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.22)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
      <div className="relative mb-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/30">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          width={1200}
          height={720}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="mb-6 flex items-start justify-between gap-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.3em] ring-1 ${categoryStyles[project.category]}`}
        >
          {project.category}
        </span>
        <span className="text-sm text-stone-400">{project.year}</span>
      </div>

      <div className="space-y-4">
        <h3 className="font-serif text-2xl text-white">{project.title}</h3>
        <p className="text-sm leading-7 text-stone-300">{project.summary}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-stone-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 pt-6">
        <p className="text-sm text-stone-400">{project.role}</p>
        <Link
          href={`/projects/${project.slug}`}
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:border-amber-300/60 hover:text-amber-100"
        >
          View Project
        </Link>
      </div>
    </article>
  );
}
