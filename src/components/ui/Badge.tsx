import React from 'react';

type BadgeVariant = 'gold' | 'primary' | 'neutral' | 'dark' | 'demo' | 'sale' | 'll';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const badgeClasses: Record<BadgeVariant, string> = {
  gold: 'bg-[#FCF7EA] text-[#8C661A] border border-[#C5973B]/35',
  primary: 'bg-[#EDF5F2] text-[#0F513D] border border-[#0F513D]/15',
  neutral: 'bg-gray-100 text-gray-700 border border-gray-200',
  dark: 'bg-[#0A1D17]/80 text-white border border-white/20 backdrop-blur-sm',
  demo: 'bg-white/95 text-[#4B5563] border border-gray-200/80 shadow-xs backdrop-blur-sm',
  sale: 'bg-[#0F513D] text-white border border-transparent',
  ll: 'bg-[#C5973B] text-[#0A1D17] border border-transparent',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${badgeClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
