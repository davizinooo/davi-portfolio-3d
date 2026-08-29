import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Play, Activity } from 'lucide-react';
import { MagnetPin } from '../ui/MagnetPin';

interface AIInteractiveWidgetProps {
  isDragMode: boolean;
}

export const AIInteractiveWidget: React.FC<AIInteractiveWidgetProps> = ({ isDragMode }) => {
  const [activation, setActivation] = useState<'GELU' | 'ReLU' | 'Sigmoid'>('GELU');
  const [isTraining, setIsTraining] = useState(false);
  const [epoch, setEpoch] = useState(100);
  const [loss, setLoss] = useState(0.042);
  const [accuracy, setAccuracy] = useState(98.6);

  const runSimulation = () => {
    setIsTraining(true);
    let currentEpoch = 0;
    setLoss(0.85);
    setAccuracy(52.0);

    const interval = setInterval(() => {
      currentEpoch += 10;
      setEpoch(currentEpoch);
      setLoss((prev) => Math.max(0.015, +(prev * 0.75 + (Math.random() * 0.02 - 0.01)).toFixed(4)));
      setAccuracy((prev) => Math.min(99.4, +(prev + (100 - prev) * 0.28).toFixed(1)));

      if (currentEpoch >= 100) {
        clearInterval(interval);
        setIsTraining(false);
      }
    }, 120);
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
        <MagnetPin color="red" size="sm" />
      </div>
      <div className="absolute top-3 right-4">
        <MagnetPin color="blue" size="sm" />
      </div>

      <div className="pt-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200">
              <Brain className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 tracking-tight">
                AI Neural Lab
              </h3>
              <p className="text-[10px] text-gray-500 font-medium">
                Inferência & Tensores
              </p>
            </div>
          </div>
          <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
            PyTorch
          </span>
        </div>

        {/* Activation Function Selector */}
        <div className="mb-2.5">
          <div className="grid grid-cols-3 gap-1">
            {(['GELU', 'ReLU', 'Sigmoid'] as const).map((fn) => (
              <button
                key={fn}
                onClick={() => setActivation(fn)}
                className={`py-1 rounded-md text-[10px] font-mono font-medium transition-all cursor-pointer ${
                  activation === fn
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {fn}()
              </button>
            ))}
          </div>
        </div>

        {/* Live Metrics Display */}
        <div className="p-2.5 rounded-xl bg-gray-900 text-white font-mono text-[11px] mb-2.5 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Status:</span>
            <span className={isTraining ? 'text-amber-400 animate-pulse' : 'text-emerald-400'}>
              {isTraining ? 'Treinando...' : 'Convergência'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Epoch:</span>
            <span className="text-white font-bold">{epoch}/100</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Loss:</span>
            <span className="text-blue-300 font-bold">{loss}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Acurácia:</span>
            <span className="text-emerald-300 font-bold">{accuracy}%</span>
          </div>
        </div>

        {/* Trigger Button */}
        <button
          onClick={runSimulation}
          disabled={isTraining}
          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer"
        >
          {isTraining ? (
            <>
              <Activity className="w-3.5 h-3.5 animate-spin" />
              <span>Otimizando...</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 fill-current" />
              <span>Simular Treino da Rede</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};
