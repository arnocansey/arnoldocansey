import { Terminal } from 'lucide-react';
import { NAV_ITEMS } from '../constants/data';

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Header = ({ activePage, setActivePage }: HeaderProps) => (
  <header className="sticky top-0 bg-black/90 backdrop-blur-md border-b border-gray-800 z-50">
    <div className="flex flex-col md:flex-row items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
      <div
        className="flex items-center space-x-2 mb-4 md:mb-0 cursor-pointer group"
        onClick={() => setActivePage('home')}
      >
        <Terminal size={22} className="text-white" />
        <span className="text-lg font-black tracking-[0.2em] group-hover:opacity-70 transition-opacity uppercase">PORTFOLIO.OS</span>
      </div>

      <nav className="flex items-center space-x-1 overflow-x-auto w-full md:w-auto">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-mono tracking-widest transition-all duration-300 border-b-2 whitespace-nowrap ${
              activePage === item.id
                ? 'border-white text-white'
                : 'border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-800'
            }`}
          >
            <item.icon size={14} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  </header>
);