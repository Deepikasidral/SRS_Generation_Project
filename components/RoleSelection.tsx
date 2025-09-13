import React from 'react';
import { UserRole } from '../types';
import { ManagerIcon } from './icons/ManagerIcon';
import { DeveloperIcon } from './icons/DeveloperIcon';

interface RoleSelectionProps {
  onSelectRole: (role: UserRole) => void;
}

const RoleCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}> = ({ icon, title, description, onClick }) => (
  <button
    onClick={onClick}
    className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md hover:shadow-lg dark:hover:shadow-brand-violet/20 border border-slate-200 dark:border-slate-700 hover:border-brand-violet dark:hover:border-brand-violet/80 transform hover:-translate-y-1 transition-all duration-300 w-full max-w-md text-left group"
  >
    <div className="flex items-start gap-4">
      <div className="bg-brand-violet-100 dark:bg-brand-violet/20 p-3 rounded-xl text-brand-violet dark:text-violet-300 mt-1">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1 group-hover:text-brand-violet transition-colors">{title}</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm">{description}</p>
      </div>
    </div>
  </button>
);


export const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelectRole }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-slate-800 dark:text-white">
        AgentSRS Dashboard
      </h1>
      <p className="text-md text-slate-500 dark:text-slate-400 max-w-2xl mb-12 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
        Welcome! Choose your role to begin generating or viewing SRS documents.
      </p>
      <div className="flex flex-col md:flex-row gap-6 animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
        <RoleCard
          icon={<ManagerIcon className="w-6 h-6" />}
          title="I'm a Manager"
          description="Define the project scope and let our AI agent create the SRS document."
          onClick={() => onSelectRole(UserRole.Manager)}
        />
        <RoleCard
          icon={<DeveloperIcon className="w-6 h-6" />}
          title="I'm a Developer"
          description="Access the document history to review and export technical specifications."
          onClick={() => onSelectRole(UserRole.Developer)}
        />
      </div>
    </div>
  );
};