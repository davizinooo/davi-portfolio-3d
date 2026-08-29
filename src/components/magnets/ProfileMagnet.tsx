import React from 'react';
import { motion } from 'framer-motion';
import { Brain, GraduationCap, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { MagnetPin } from '../ui/MagnetPin';

interface ProfileMagnetProps {
  isDragMode: boolean;
}

export const ProfileMagnet: React.FC<ProfileMagnetProps> = ({ isDragMode }) => {
  const { personal } = portfolioData;

  return (
    <motion.div
      drag={isDragMode}
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      dragElastic={0.2}
      whileHover={{ y: -2 }}
      whileTap={isDragMode ? { scale: 1.02, rotate: 1 } : {}}
      className={`relative bg-white/95 rounded-2xl p-4 sm:p-5 border border-gray-200/90 magnet-card-shadow transition-shadow backdrop-blur-sm ${
        isDragMode ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
    >
      {/* Realist Magnet Pins holding the card to the steel pegboard */}
      <div className="absolute top-3 left-4">
        <MagnetPin color="silver" size="sm" />
      </div>
      <div className="absolute top-3 right-4">
        <MagnetPin color="blue" size="sm" />
      </div>

      <div className="pt-1">
        {/* Top Tag & Availability */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/80">
            <GraduationCap className="w-3 h-3" />
            {personal.role}
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {personal.availability}
          </span>
        </div>

        {/* Name & Headline */}
        <div className="mb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gray-900 via-blue-900 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shadow-md border border-white/20">
              <Brain className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                {personal.name}
              </h1>
              <p className="text-xs font-semibold text-blue-600 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {personal.specialty}
              </p>
            </div>
          </div>
        </div>

        {/* Bio Text */}
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3">
          {personal.bio}
        </p>

        {/* Key Metrics / Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-2.5 border-t border-gray-100">
          {personal.stats.map((stat, i) => (
            <div
              key={i}
              className="p-1.5 rounded-lg bg-gray-50/80 border border-gray-100 flex flex-col justify-center"
            >
              <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400">
                {stat.label}
              </span>
              <span className="text-[11px] font-bold text-gray-800 mt-0.5">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
