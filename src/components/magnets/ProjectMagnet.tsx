import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/portfolioData';
import { MagnetPin } from '../ui/MagnetPin';
import { GithubIcon } from '../ui/Icons';

interface ProjectMagnetProps {
  project: Project;
  isDragMode: boolean;
  onSelectProject: (project: Project) => void;
  index: number;
}

export const ProjectMagnet: React.FC<ProjectMagnetProps> = ({
  project,
  isDragMode,
  onSelectProject,
  index,
}) => {
  // Rotate magnet pin colors for visual variety
  const pinColors: Array<'silver' | 'red' | 'blue' | 'yellow'> = ['red', 'blue', 'silver', 'yellow'];
  const pinColor = pinColors[index % pinColors.length];

  return (
    <motion.div
      drag={isDragMode}
      dragConstraints={{ left: -80, right: 80, top: -80, bottom: 80 }}
      dragElastic={0.15}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={isDragMode ? { scale: 1.02 } : {}}
      className={`group relative bg-white/95 rounded-xl p-3 sm:p-4 border border-gray-200/90 magnet-card-shadow hover:magnet-card-shadow-active transition-all flex flex-col justify-between ${
        isDragMode ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
    >
      {/* Top Corner Magnet Pin */}
      <div className="absolute top-2.5 right-3">
        <MagnetPin color={pinColor} size="sm" />
      </div>

      <div>
        {/* Category & Status */}
        <div className="flex items-center gap-1.5 mb-1.5 pr-6">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
            {project.category}
          </span>
          {project.metrics && (
            <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              {project.metrics}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelectProject(project)}
          className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors cursor-pointer flex items-center gap-1"
        >
          {project.title}
          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-blue-600" />
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-xs mt-1 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-2.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] font-medium rounded border border-gray-200/80"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-1.5 py-0.5 text-gray-400 text-[10px]">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Footer Action Links */}
      <div className="pt-2.5 mt-2.5 border-t border-gray-100 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              title="Código no GitHub"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              title="Demonstração Online"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <button
          onClick={() => onSelectProject(project)}
          className="text-[11px] font-semibold text-gray-700 hover:text-blue-600 py-1 px-2.5 rounded hover:bg-gray-100 transition-colors cursor-pointer"
        >
          Ver Detalhes
        </button>
      </div>
    </motion.div>
  );
};
