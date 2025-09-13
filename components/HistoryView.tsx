import React from 'react';
import { HistoryItem, SRSData } from '../types';
import { DocumentIcon } from './icons/DocumentIcon';
import { TrashIcon } from './icons/TrashIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface HistoryViewProps {
  history: HistoryItem[];
  onSelect: (srs: SRSData) => void;
  onDelete: (id: number) => void;
  onGenerateNew: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, onSelect, onDelete, onGenerateNew }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col">
      <div className="mb-6 flex justify-between items-center flex-shrink-0">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Document History
        </h1>
        <button
            onClick={onGenerateNew}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-violet text-white font-medium rounded-lg hover:bg-brand-violet-700 transition-colors"
        >
            <SparklesIcon className="w-5 h-5" />
            <span>Generate New</span>
        </button>
      </div>

      <div className="flex-grow overflow-y-auto">
        {history.length === 0 ? (
          <div className="text-center py-20 bg-slate-100 dark:bg-slate-800 rounded-2xl h-full flex flex-col justify-center items-center">
            <DocumentIcon className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-500 mb-4" />
            <h2 className="text-xl font-semibold text-slate-800 dark:text-white">No Documents Found</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">
              Get started by generating your first SRS document.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center justify-between"
              >
                <button onClick={() => onSelect(item)} className="flex-grow text-left group">
                  <p className="font-bold text-md text-slate-800 dark:text-white group-hover:text-brand-violet dark:group-hover:text-violet-400 transition-colors">{item.projectName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {new Date(item.generatedAt).toLocaleString()}
                  </p>
                </button>
                <button
                  onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item.id);
                  }}
                  aria-label={`Delete document ${item.projectName}`}
                  className="p-2 rounded-full text-slate-400 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/50 dark:hover:text-red-400 transition-colors"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};