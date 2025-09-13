import React, { useState, useEffect } from 'react';

const messages = [
  'Analyzing project scope...',
  'Drafting introduction and purpose...',
  'Structuring functional requirements...',
  'Defining user stories...',
  'Outlining non-functional requirements...',
  'Compiling the final document...',
];

export const LoadingState: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 2000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
      <div className="w-16 h-16 border-4 border-brand-violet border-t-transparent rounded-full animate-spin mb-6"></div>
      <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">Generating Your SRS Document</h2>
      <p className="text-slate-500 dark:text-slate-300 transition-opacity duration-500">
        {messages[messageIndex]}
      </p>
    </div>
  );
};