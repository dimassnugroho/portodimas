import React from 'react';

interface SectionKickerProps {
  children: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionKicker: React.FC<SectionKickerProps> = ({
  children,
  align = 'left',
  className = '',
}) => {
  return (
    <p
      className={`font-editorial text-xl md:text-2xl text-[#6B7280] tracking-tight ${
        align === 'center' ? 'text-center' : 'text-left'
      } ${className}`}
    >
      {children}
    </p>
  );
};
