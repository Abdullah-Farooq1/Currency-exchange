
import React from 'react';

export const SwapIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M17 2.1l4 4-4 4" />
        <path d="M21 6.1H3" />
        <path d="M7 21.9l-4-4 4-4" />
        <path d="M3 17.9h18" />
    </svg>
);
