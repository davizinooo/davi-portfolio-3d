import React from 'react';
import { Move, LayoutGrid, RotateCcw, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './ui/Icons';

interface NavbarProps {
  isDragMode: boolean;
  setIsDragMode: (val: boolean) => void;
  onResetPositions: () => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDragMode,
  setIsDragMode,
  onResetPositions,
  activeFilter,
  setActiveFilter,
}) => {
  const categories = ['Todos', 'AI & ML', 'Algorithm & CS', 'Full Stack'];

  return (
    <header className="w-full shrink-0 px-4 pt-3 pb-2 z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 py-2 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
        {/* Left: Davi Rodrigues Brand */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center text-white font-bold text-xs shadow-xs">
            DR
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-gray-900 tracking-tight">
              {portfolioData.personal.name}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Estudante CC & IA
            </span>
          </div>
        </div>

        {/* Center: Category Filters */}
        <div className="hidden sm:flex items-center gap-1 p-0.5 bg-gray-100/80 rounded-xl">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                activeFilter === category
                  ? 'bg-white text-gray-900 shadow-xs font-semibold'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Right: Mode Toggle & Socials */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDragMode(!isDragMode)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              isDragMode
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-gray-100/90 text-gray-700 hover:bg-gray-200/90 border border-gray-200/60'
            }`}
            title="Arrastar e organizar ímãs livremente pelo painel de aço"
          >
            {isDragMode ? (
              <>
                <Move className="w-3 h-3" />
                <span className="hidden md:inline">Modo Magnético</span>
              </>
            ) : (
              <>
                <LayoutGrid className="w-3 h-3" />
                <span className="hidden md:inline">Modo Grid</span>
              </>
            )}
          </button>

          {isDragMode && (
            <button
              onClick={onResetPositions}
              className="p-1.5 rounded-xl bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200 text-xs font-medium transition-all cursor-pointer"
              title="Restaurar posições originais"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <div className="h-4 w-px bg-gray-200 mx-1 hidden md:block" />

          <div className="flex items-center gap-1">
            <a
              href={portfolioData.personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-gray-500 hover:text-gray-900 transition-colors"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-gray-500 hover:text-blue-600 transition-colors"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.social.email}`}
              className="p-1.5 text-gray-500 hover:text-blue-600 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
