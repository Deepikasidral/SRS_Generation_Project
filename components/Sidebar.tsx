import React from 'react';
import { HomeIcon } from './icons/HomeIcon';
import { ManagerIcon } from './icons/ManagerIcon';
import { HistoryIcon } from './icons/HistoryIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { DeveloperIcon } from './icons/DeveloperIcon';
import type { ActiveView } from '../App';

interface SidebarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onNavigate: (view: ActiveView) => void;
  activeView: ActiveView;
  isDeveloperVisible: boolean;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  isActive?: boolean;
  isDisabled?: boolean;
}> = ({ icon, label, onClick, isActive, isDisabled }) => (
  <button
    onClick={onClick}
    aria-label={label}
    disabled={isDisabled}
    className={`w-full flex items-center justify-center text-center p-3 rounded-lg transition-colors duration-200 group ${
      isActive
        ? 'bg-brand-violet-500 dark:bg-brand-violet-700 text-white'
        : isDisabled 
        ? 'text-violet-300 dark:text-violet-700 cursor-not-allowed'
        : 'text-violet-200 dark:text-violet-300 hover:bg-brand-violet-500 dark:hover:bg-brand-violet-700 hover:text-white'
    }`}
  >
    {icon}
  </button>
);


export const Sidebar: React.FC<SidebarProps> = ({ theme, toggleTheme, onNavigate, activeView, isDeveloperVisible }) => {
  return (
    <aside className="w-20 h-screen bg-brand-violet-600 dark:bg-brand-violet-900 p-3 flex flex-col items-center justify-between shadow-lg screen-only">
        <div className="w-full">
            <button onClick={() => onNavigate('role')} className="flex items-center justify-center transition-transform hover:scale-105 mb-10 p-2 w-full">
                <div className="bg-white/90 dark:bg-brand-violet-500 p-2 rounded-lg">
                    <SparklesIcon className="w-6 h-6 text-brand-violet-600 dark:text-white" />
                </div>
            </button>
            <nav className="space-y-3">
                <NavItem icon={<HomeIcon className="w-6 h-6" />} label="Home" onClick={() => onNavigate('role')} isActive={activeView === 'role'} />
                <NavItem icon={<ManagerIcon className="w-6 h-6" />} label="Manager" onClick={() => onNavigate('manager')} isActive={activeView === 'manager'} />
                <NavItem icon={<HistoryIcon className="w-6 h-6" />} label="History" onClick={() => onNavigate('history')} isActive={activeView === 'history'} />
                <NavItem icon={<DeveloperIcon className="w-6 h-6" />} label="Developer" onClick={() => onNavigate('developer')} isActive={activeView === 'developer'} isDisabled={!isDeveloperVisible}/>
            </nav>
        </div>
      
      <div className="flex flex-col items-center gap-4 w-full">
        <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-full p-3 rounded-lg flex items-center justify-center text-violet-200 dark:text-violet-300 hover:bg-brand-violet-500 dark:hover:bg-brand-violet-700 hover:text-white transition-colors"
        >
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm-.707 8.486a1 1 0 011.414 0l.707-.707a1 1 0 01-1.414-1.414l-.707.707zM3 11a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" /></svg>
            )}
        </button>
      </div>
    </aside>
  );
};