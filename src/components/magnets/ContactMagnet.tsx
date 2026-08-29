import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../../data/portfolioData';
import { MagnetPin } from '../ui/MagnetPin';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

interface ContactMagnetProps {
  isDragMode: boolean;
}

export const ContactMagnet: React.FC<ContactMagnetProps> = ({ isDragMode }) => {
  const { social } = portfolioData.personal;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(social.email);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#0071e3', '#34c759', '#ff9500', '#af52de'],
    });
    setTimeout(() => setCopied(false), 2500);
  };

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
        <MagnetPin color="blue" size="sm" />
      </div>
      <div className="absolute top-3 right-4">
        <MagnetPin color="silver" size="sm" />
      </div>

      <div className="pt-1">
        <div className="flex items-center gap-2 mb-2.5">
          <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
            <Send className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 tracking-tight">
              Vamos Conversar?
            </h3>
            <p className="text-[10px] text-gray-500 font-medium">
              Conecte-se comigo ou envie uma proposta
            </p>
          </div>
        </div>

        {/* Copy Email Pill Button */}
        <div className="mb-2.5">
          <button
            onClick={handleCopyEmail}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 hover:bg-gray-100/90 border border-gray-200 text-xs font-semibold text-gray-800 transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-[11px] truncate max-w-[150px] sm:max-w-none">{social.email}</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-gray-500 group-hover:text-blue-600">
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-600 font-bold">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copiar</span>
                </>
              )}
            </div>
          </button>
        </div>

        {/* Social Buttons Grid */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-900 text-white text-xs font-medium hover:bg-black transition-all shadow-xs"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0a66c2] text-white text-xs font-medium hover:bg-[#084e96] transition-all shadow-xs"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};
