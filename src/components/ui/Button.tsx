import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'outline' | 'outlineLight' | 'whatsapp';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0F513D] text-white hover:bg-[#093A2B] border border-transparent shadow-sm',
  secondary:
    'bg-[#EDF5F2] text-[#0F513D] hover:bg-[#dcebe5] border border-[#0F513D]/10',
  gold:
    'bg-[#C5973B] text-[#0A1D17] hover:bg-[#A67C29] hover:text-white border border-transparent shadow-sm font-semibold',
  outline:
    'bg-white text-[#111827] border border-[#E5E7EB] hover:border-[#0F513D] hover:text-[#0F513D]',
  outlineLight:
    'bg-transparent text-white border border-white/60 hover:bg-white hover:text-[#0A1D17]',
  whatsapp:
    'bg-[#16A34A] text-white hover:bg-[#15803D] border border-transparent shadow-sm',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm min-h-[38px]',
  md: 'px-5 py-2.5 text-sm sm:text-[15px] min-h-[44px]',
  lg: 'px-7 py-3.5 text-base min-h-[50px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5973B] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
