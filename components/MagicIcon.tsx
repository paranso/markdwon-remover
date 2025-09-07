
import React from 'react';

interface IconProps {
  className?: string;
}

export const MagicIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className={className}
    >
        <path d="M12 2L9 9l-7 3 7 3 3 7 3-7 7-3-7-3z" />
        <path d="M22 12L19 5" />
        <path d="M12 22l-3-7" />
    </svg>
);
