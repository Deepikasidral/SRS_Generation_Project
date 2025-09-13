import React from 'react';

export const MarkdownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 20 20" 
        fill="currentColor" 
        className={className}
    >
        <path fillRule="evenodd" d="M2 4a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V4zm11 2a1 1 0 00-1 1v6a1 1 0 102 0V7a1 1 0 00-1-1zm-4 1a1 1 0 10-2 0v2h2V7zM9 13v-2H7v2a1 1 0 102 0z" clipRule="evenodd" />
    </svg>
);
