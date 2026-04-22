import { Code, Palette, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  type: string;
}

export const ProjectCard = ({ title, category, description, type }: ProjectCardProps) => (
  <div className="group border border-gray-800 bg-zinc-950 p-6 hover:border-white transition-all duration-500 relative">
    <div className="flex items-start justify-between mb-6">
      <div className="p-2 border border-gray-800 group-hover:border-white transition-colors">
        {type === 'web' ? <Code size={20} /> : <Palette size={20} />}
      </div>
      <span className="text-[10px] font-mono text-gray-500 tracking-tighter uppercase px-2 py-1 border border-gray-800">
        {category}
      </span>
    </div>

    <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-white transition-colors uppercase">
      {title}
    </h3>
    <p className="text-gray-500 text-sm leading-relaxed mb-6 h-12 overflow-hidden">
      {description}
    </p>

    <div className="relative w-full h-40 bg-zinc-900 border border-gray-800 overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px' }}
      />
      <span className="font-mono text-[10px] text-gray-700 tracking-[0.5em] group-hover:text-gray-400 transition-colors">
        PREVIEW_UNAVAILABLE
      </span>
      <ExternalLink size={14} className="absolute bottom-3 right-3 text-gray-600 group-hover:text-white" />
    </div>
  </div>
);