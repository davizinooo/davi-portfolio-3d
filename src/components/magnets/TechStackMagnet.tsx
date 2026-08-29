import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { portfolioData, type TechItem } from '../../data/portfolioData';
import { MagnetPin } from '../ui/MagnetPin';

interface TechStackMagnetProps {
  isDragMode: boolean;
}

export const TechStackMagnet: React.FC<TechStackMagnetProps> = ({ isDragMode }) => {
  const { techStack } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const categories = ['Todas', 'AI / Machine Learning', 'Linguagens', 'Frontend', 'Backend & Tools'];

  const filteredTech = selectedCategory === 'Todas'
    ? techStack
    : techStack.filter((t) => t.category === selectedCategory);

  return (
    <motion.div
      drag={isDragMode}
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      dragElastic={0.2}
      whileHover={{ y: -2 }}
      className={`relative bg-white/95 rounded-2xl p-4 sm:p-5 border border-gray-200/90 magnet-card-shadow backdrop-blur-sm ${
        isDragMode ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
    >
      {/* Realist Magnet Pin */}
      <div className="absolute top-3 left-4">
        <MagnetPin color="yellow" size="sm" />
      </div>
      <div className="absolute top-3 right-4">
        <MagnetPin color="silver" size="sm" />
      </div>

      <div className="pt-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600 border border-amber-200">
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 tracking-tight">
                Tech Stack
              </h3>
              <p className="text-[10px] text-gray-500 font-medium">
                Habilidades no painel
              </p>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1 mb-2.5 pb-2 border-b border-gray-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gray-900 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200/80'
              }`}
            >
              {cat === 'AI / Machine Learning' ? 'IA / ML' : cat}
            </button>
          ))}
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 gap-1.5 max-h-[140px] overflow-y-auto pr-0.5">
          {filteredTech.map((tech: TechItem) => (
            <div
              key={tech.name}
              className="flex items-center justify-between p-1.5 rounded-lg bg-gray-50/90 border border-gray-200/70 hover:border-blue-300 hover:bg-blue-50/30 transition-all group"
            >
              <span className="text-[11px] font-semibold text-gray-800 group-hover:text-blue-600 truncate">
                {tech.name}
              </span>
              <span
                className={`text-[8px] font-bold px-1 py-0.5 rounded ml-1 ${
                  tech.level === 'Avançado'
                    ? 'bg-emerald-100 text-emerald-800'
                    : tech.level === 'Intermediário'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {tech.level === 'Intermediário' ? 'Interm.' : tech.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
