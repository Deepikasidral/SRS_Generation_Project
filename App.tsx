import React, { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useLocalStorage } from './hooks/useLocalStorage';
import { UserRole, SRSData, HistoryItem } from './types';
import { generateSRS } from './services/geminiService';



import { Sidebar } from './components/Sidebar';
import { RoleSelection } from './components/RoleSelection';
import { ManagerView } from './components/ManagerView';
import { DeveloperView } from './components/DeveloperView';
import { LoadingState } from './components/LoadingState';
import { HistoryView } from './components/HistoryView';
import SRSContainer from './components/SRSContainer';

export type ActiveView = 'role' | 'manager' | 'developer' | 'history';

const App: React.FC = () => {
  const [theme, toggleTheme] = useTheme();
  const [srsHistory, setSrsHistory] = useLocalStorage<HistoryItem[]>('srsHistory', []);
  const [activeView, setActiveView] = useState<ActiveView>('role');
  const [currentSrsData, setCurrentSrsData] = useState<SRSData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleNavigate = (view: ActiveView) => {
    setError(null);
    if (view === 'role') {
      setCurrentSrsData(null);
    }
    // Prevent navigating to developer view if no SRS is loaded
    if (view === 'developer' && !currentSrsData) {
      setActiveView('history');
      return;
    }
    setActiveView(view);
  };
  
  const handleRoleSelect = (role: UserRole) => {
    if (role === UserRole.Manager) {
      handleNavigate('manager');
    } else {
      // Developer role now goes to history first
      handleNavigate('history');
    }
  };

  const handleGenerate = async (description: string) => {
    setIsLoading(true);
    setError(null);
    setActiveView('developer'); // Show loading state in the main content area
    try {
      const data = await generateSRS(description);
      const newHistoryItem: HistoryItem = { 
        ...data, 
        id: Date.now(), 
        generatedAt: new Date().toISOString() 
      };
      setSrsHistory(prev => [newHistoryItem, ...prev]);
      setCurrentSrsData(data);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
      setActiveView('manager'); // Go back to manager view on error
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSelectFromHistory = (srs: SRSData) => {
    setCurrentSrsData(srs);
    setActiveView('developer');
  };

  const handleDeleteFromHistory = (id: number) => {
    setSrsHistory(prev => prev.filter(item => item.id !== id));
    if (currentSrsData && (currentSrsData as HistoryItem).id === id) {
        setCurrentSrsData(null);
        // If the deleted item was being viewed, stay on history page
        setActiveView('history');
    }
  };

  const handleReset = () => {
    setCurrentSrsData(null);
    setError(null);
    setIsLoading(false);
    setActiveView('role');
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingState />;
    }
    
    // Dedicated error view for manager screen
    if (error && activeView === 'manager') {
       return (
        <ManagerView onGenerate={handleGenerate} error={error} />
      );
    }

    switch (activeView) {
      case 'developer':
    return currentSrsData 
      ? (
        <SRSContainer 
          initialSRS={currentSrsData} 
        />
      ) 
      : (
        <HistoryView 
          history={srsHistory} 
          onSelect={handleSelectFromHistory} 
          onDelete={handleDeleteFromHistory} 
          onGenerateNew={() => handleNavigate('manager')} 
        />
      );

      case 'manager':
        return <ManagerView onGenerate={handleGenerate} />;
      case 'history':
        return <HistoryView history={srsHistory} onSelect={handleSelectFromHistory} onDelete={handleDeleteFromHistory} onGenerateNew={() => handleNavigate('manager')} />;
      case 'role':
      default:
        return <RoleSelection onSelectRole={handleRoleSelect} />;
    }
  };

  return (
    <div className={`min-h-screen font-sans text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 flex main-layout`}>
      <Sidebar 
        onNavigate={handleNavigate} 
        activeView={activeView} 
        theme={theme} 
        toggleTheme={toggleTheme}
        isDeveloperVisible={!!currentSrsData}
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto h-screen">
        <div className="bg-white dark:bg-slate-800/50 w-full h-full rounded-3xl shadow-sm p-6 lg:p-8">
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;