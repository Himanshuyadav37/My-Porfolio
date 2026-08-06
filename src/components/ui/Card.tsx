import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glow = true,
  hoverEffect = true,
  ...props
}) => {
  return (
    <div
      className={`
        relative bg-[#151515] border border-[#262626] hover:border-white/10 rounded-xl p-6 text-white overflow-hidden
        transition-all duration-350 ease-out
        ${hoverEffect ? 'hover-lift' : ''}
        ${glow ? 'glow-card' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Light subtle inner reflection line on the card top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
      {children}
    </div>
  );
};
