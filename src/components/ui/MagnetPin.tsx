import React from 'react';

interface MagnetPinProps {
  color?: 'silver' | 'red' | 'blue' | 'black' | 'yellow';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const MagnetPin: React.FC<MagnetPinProps> = ({
  color = 'silver',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const colorStyles = {
    silver: 'from-[#f9fafb] via-[#d1d5db] to-[#9ca3af] border-[#e5e7eb]',
    red: 'from-[#ff6b6b] via-[#ee5253] to-[#c0392b] border-[#ff7675]',
    blue: 'from-[#60a5fa] via-[#0071e3] to-[#1d4ed8] border-[#93c5fd]',
    black: 'from-[#4b5563] via-[#1f2937] to-[#111827] border-[#6b7280]',
    yellow: 'from-[#fde047] via-[#eab308] to-[#ca8a04] border-[#fef08a]',
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full bg-gradient-to-br ${colorStyles[color]} shadow-md border border-white/60 select-none ${sizeClasses[size]} ${className}`}
      title="Ímã de fixação"
    >
      {/* Inner metallic specular highlight */}
      <span className="w-1/3 h-1/3 rounded-full bg-white/80 filter blur-[0.5px] -translate-x-[1px] -translate-y-[1px]" />
    </div>
  );
};
