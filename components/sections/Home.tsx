import { ChevronRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../constants/data';

interface HomeProps {
  setPage: (page: string) => void;
}

export const Home = ({ setPage }: HomeProps) => (
  <section className="flex flex-col justify-center py-20 animate-in fade-in slide-in-from-left-4 duration-700">
    <div className="inline-flex items-center space-x-2 border border-gray-800 px-3 py-1 mb-8 w-fit">
      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
        SYSTEM_VERSION_{PERSONAL_INFO.systemVersion}
      </span>
    </div>

    <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-8 uppercase">
      {PERSONAL_INFO.title.split(' ')[0]}<br />
      <span className="text-zinc-800 outline-text">{PERSONAL_INFO.title.split(' ').slice(1).join(' ') || 'PORTFOLIO'}</span>
    </h1>

    <p className="text-xl text-gray-500 max-w-xl font-light leading-relaxed mb-10">
      {PERSONAL_INFO.description}
    </p>

    <div className="flex gap-4">
      <button
        onClick={() => setPage('web')}
        className="px-8 py-4 bg-white text-black font-mono font-black text-sm hover:bg-zinc-200 transition-colors flex items-center group"
      >
        EXECUTE_WORK <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </section>
);