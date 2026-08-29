import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar } from 'lucide-react';
import { portfolioData, type Milestone } from '../../data/portfolioData';

interface ExperienceMagnetProps {
  isDragMode: boolean;
}

export const ExperienceMagnet: React.FC<ExperienceMagnetProps> = ({ isDragMode }) => {
  const { milestones } = portfolioData;

  return (
    <motion.div
      drag={isDragMode}
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      dragElastic={0.2}
      whileHover={{ y: -2 }}
      className={`relative bg-white/95 rounded-2xl p-3 sm:p-4 border border-gray-200/90 magnet-card-shadow backdrop-blur-sm ${
        isDragMode ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
    >
      <div className="pt-1">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-purple-50 text-purple-600 border border-purple-200">
            <BookOpen className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 tracking-tight">
              Trajetória Acadêmica
            </h3>
            <p className="text-[10px] text-gray-500 font-medium">
              Ciência da Computação & IA
            </p>
          </div>
        </div>

        {/* Timeline Items */}
        <div className="space-y-2.5 relative before:absolute before:inset-0 before:left-2.5 before:w-0.5 before:bg-gray-200">
          {milestones.map((item: Milestone, idx) => (
            <div key={idx} className="relative flex items-start gap-2.5 pl-6 group">
              <div className="absolute left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-purple-500 group-hover:scale-125 transition-transform" />
              <div className="flex-1 bg-gray-50/70 p-2 rounded-lg border border-gray-200/60 hover:bg-purple-50/20 hover:border-purple-200 transition-all">
                <div className="flex items-center justify-between gap-1.5 mb-0.5">
                  <span className="text-[11px] font-bold text-gray-900">
                    {item.title}
                  </span>
                  <span className="text-[9px] font-semibold text-purple-700 bg-purple-100/80 px-1.5 py-0.5 rounded">
                    {item.badge}
                  </span>
                </div>
                <div className="text-[10px] text-gray-500 font-medium mb-1 flex items-center gap-1">
                  <Calendar className="w-2.5 h-2.5 text-gray-400" />
                  {item.year} • {item.institution}
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
