import React from 'react';
import { ThreePegboard } from './ThreePegboard';

export const SteelPegboard: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <ThreePegboard />
    </div>
  );
};
