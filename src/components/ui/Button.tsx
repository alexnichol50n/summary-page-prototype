import React, { ButtonHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  showChevron?: boolean;
  fullWidth?: boolean;
}

const buttonStyles: Record<ButtonVariant, string> = {
  primary: 'bg-[#FFE600] text-[#2D2D2D] hover:bg-yellow-400',
  secondary: 'bg-white text-[#2D2D2D] border border-[#E0E4E8] hover:bg-gray-50',
  outline: 'bg-transparent border border-[#E0E4E8] text-[#2D2D2D] hover:bg-gray-50',
  ghost: 'bg-transparent text-[#2D2D2D] hover:bg-gray-100',
  link: 'bg-transparent text-[#2D2D2D] hover:underline p-0 h-auto',
};

const buttonSizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  showChevron = false,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors';
  const widthClass = fullWidth ? 'w-full' : '';
  
  return (
    <button
      className={`${baseStyles} ${buttonStyles[variant]} ${buttonSizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
      {children}
      {showChevron && (
        <ChevronDown className={`ml-2 h-4 w-4 ${iconPosition === 'right' && !icon ? 'ml-2' : ''}`} />
      )}
      {icon && iconPosition === 'right' && <span className="ml-2">{icon}</span>}
    </button>
  );
};
