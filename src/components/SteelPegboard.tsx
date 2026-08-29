import React from 'react';
import { ThreePegboard } from './ThreePegboard';

export const SteelPegboard: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-1 sm:p-3">
      {/* 
        Container for the 3D Three.js Perforated Steel Pegboard
        - Expanded size, no screws, larger holes
      */}
      <div className="relative w-[96vw] max-w-[1900px] h-[92vh] max-h-[95vh] flex items-center justify-center">
        <ThreePegboard />
      </div>
    </div>
  );
};
