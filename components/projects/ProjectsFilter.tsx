'use client';

import { useMemo, useState } from 'react';
import type { ProjectCategory, ProjectItem } from '../../lib/content';
import { projectCategories } from '../../lib/content';
import { ProjectCard } from '../ui/ProjectCard';

export function ProjectsFilter({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {projectCategories.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setActiveCategory(option.value)}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.25em] transition ${
              activeCategory === option.value
                ? 'bg-white text-stone-950'
                : 'border border-white/10 text-stone-300 hover:border-amber-300/40 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
