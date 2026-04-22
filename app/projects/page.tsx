import { ProjectsFilter } from '../../components/projects/ProjectsFilter';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { projects } from '../../lib/content';

export const metadata = {
  title: 'Projects',
  description: 'Selected web and design work from Arnold Ocansey, including case-study pages and filterable categories.',
};

export default function ProjectsPage() {
  return (
    <div className="space-y-10 py-10">
      <SectionHeading
        eyebrow="Projects"
        title="A growing archive of product, interface, and visual design work."
        description="Browse by category, then open each project page for the challenge, solution, role, and outcome."
      />
      <ProjectsFilter projects={projects} />
    </div>
  );
}
