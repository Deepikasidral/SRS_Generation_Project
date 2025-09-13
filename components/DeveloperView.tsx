import React, { useState, useEffect, useRef } from 'react';
import { SRSData, SRSFeature, SRSNonFunctionalRequirement } from '../types';
import { SRSDocumentDisplay } from './SRSDocumentDisplay';
import { DownloadIcon } from './icons/DownloadIcon';
import { MarkdownIcon } from './icons/MarkdownIcon';
import { TextIcon } from './icons/TextIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

// --- Helper Functions for Exporting ---
const downloadFile = (content: string, fileName: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const srsToMarkdown = (srs: SRSData): string => {
  let md = `# Software Requirements Specification: ${srs.projectName}\n\n`;

  // --- Introduction ---
  md += `## 1. Introduction\n\n`;
  md += `### 1.1 Purpose\n${srs.introduction.purpose}\n\n`;
  md += `### 1.2 Scope\n${srs.introduction.scope}\n\n`;
  md += `### 1.3 Target Audience\n${srs.introduction.targetAudience || 'N/A'}\n\n`;
  if (srs.introduction.definitions) md += `### 1.4 Definitions\n${srs.introduction.definitions}\n\n`;
  if (srs.introduction.references) md += `### 1.5 References\n${srs.introduction.references}\n\n`;
  if (srs.introduction.overview) md += `### 1.6 Overview\n${srs.introduction.overview}\n\n`;

  // --- Overall Description ---
  if (srs.overallDescription) {
    md += `## 2. Overall Description\n\n`;
    Object.entries(srs.overallDescription).forEach(([key, value]) => {
      if (value) md += `### ${key}\n${value}\n\n`;
    });
  }

  // --- Functional Requirements ---
  md += `## 3. Functional Requirements / System Features\n\n`;
  srs.systemFeatures.forEach((feature, idx) => {
    md += `### ${idx + 1}. ${feature.featureName}\n`;
    md += `${feature.description}\n\n`;
    if (feature.userStories?.length) {
      md += `**User Stories:**\n`;
      feature.userStories.forEach(story => md += `- ${story}\n`);
      md += `\n`;
    }
  });

  // --- External Interfaces ---
  if (srs.externalInterfaceRequirements) {
    md += `## 4. External Interface Requirements\n\n`;
    Object.entries(srs.externalInterfaceRequirements).forEach(([key, value]) => {
      if (value) md += `### ${key}\n${value}\n\n`;
    });
  }

  // --- Non-Functional Requirements ---
  md += `## 5. Non-Functional Requirements\n\n`;
  srs.nonFunctionalRequirements.forEach(req => {
    md += `### ${req.category}\n- ${req.requirement}\n\n`;
  });

  return md;
};

const srsToPlainText = (srs: SRSData): string => {
  let txt = `SOFTWARE REQUIREMENTS SPECIFICATION: ${srs.projectName.toUpperCase()}\n\n`;

  txt += `1. INTRODUCTION\n`;
  txt += `------------------------\n`;
  txt += `Purpose: ${srs.introduction.purpose}\n`;
  txt += `Scope: ${srs.introduction.scope}\n`;
  txt += `Target Audience: ${srs.introduction.targetAudience || 'N/A'}\n`;
  if (srs.introduction.definitions) txt += `Definitions: ${srs.introduction.definitions}\n`;
  if (srs.introduction.references) txt += `References: ${srs.introduction.references}\n`;
  if (srs.introduction.overview) txt += `Overview: ${srs.introduction.overview}\n`;

  if (srs.overallDescription) {
    txt += `\n2. OVERALL DESCRIPTION\n`;
    txt += `------------------------\n`;
    Object.entries(srs.overallDescription).forEach(([key, value]) => {
      if (value) txt += `${key}: ${value}\n`;
    });
  }

  txt += `\n3. FUNCTIONAL REQUIREMENTS\n`;
  txt += `------------------------\n`;
  srs.systemFeatures.forEach((feature, idx) => {
    txt += `${idx + 1}. ${feature.featureName}\n`;
    txt += `Description: ${feature.description}\n`;
    if (feature.userStories?.length) {
      txt += `User Stories:\n`;
      feature.userStories.forEach(story => txt += `- ${story}\n`);
    }
    txt += `\n`;
  });

  if (srs.externalInterfaceRequirements) {
    txt += `\n4. EXTERNAL INTERFACE REQUIREMENTS\n`;
    Object.entries(srs.externalInterfaceRequirements).forEach(([key, value]) => {
      if (value) txt += `${key}: ${value}\n`;
    });
  }

  txt += `\n5. NON-FUNCTIONAL REQUIREMENTS\n`;
  txt += `------------------------\n`;
  srs.nonFunctionalRequirements.forEach(req => {
    txt += `${req.category}: ${req.requirement}\n`;
  });

  return txt;
};

// --- Component ---
interface DeveloperViewProps {
  srsData: SRSData;
  onReset: () => void;
  onClarificationsSubmit?: (answers: Record<string, string>) => void;
}

export const DeveloperView: React.FC<DeveloperViewProps> = ({ srsData, onReset, onClarificationsSubmit }) => {
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [clarificationAnswers, setClarificationAnswers] = useState<Record<string, string>>({});
  const exportMenuRef = useRef<HTMLDivElement>(null);

  // --- Check missing fields and generate clarifications ---
  const missingFields: string[] = [];

// --- Introduction ---
if (!srsData.introduction.targetAudience) missingFields.push('Target Audience');
if (!srsData.introduction.definitions) missingFields.push('Definitions');

if (!srsData.introduction.overview) missingFields.push('Overview');

// --- Overall Description ---
if (srsData.overallDescription) {
  Object.entries(srsData.overallDescription).forEach(([key, value]) => {
    if (!value) missingFields.push(key);
  });
}

// --- External Interface Requirements ---
if (srsData.externalInterfaceRequirements) {
  Object.entries(srsData.externalInterfaceRequirements).forEach(([key, value]) => {
    if (!value) missingFields.push(key);
  });
}

// --- System Features ---
if (!srsData.systemFeatures.length) missingFields.push('System Features');

// --- Non-Functional Requirements ---
if (!srsData.nonFunctionalRequirements.length) missingFields.push('Non-Functional Requirements');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
        setIsExportMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = (format: 'pdf' | 'md' | 'txt') => {
    const filename = srsData.projectName.replace(/\s+/g, '_');
    switch (format) {
      case 'pdf':
        window.print();
        break;
      case 'md':
        downloadFile(srsToMarkdown(srsData), `${filename}.md`, 'text/markdown');
        break;
      case 'txt':
        downloadFile(srsToPlainText(srsData), `${filename}.txt`, 'text/plain');
        break;
    }
    setIsExportMenuOpen(false);
  };

  const handleClarificationChange = (field: string, value: string) => {
    setClarificationAnswers(prev => ({ ...prev, [field]: value }));
  };

  const handleClarificationsSubmitClick = () => {
  if (!onClarificationsSubmit) return;

  // Create a copy of current SRS
  const updatedSRS: SRSData = { ...srsData };

  // Merge clarification answers into Introduction
  if (clarificationAnswers['Target Audience']) {
    updatedSRS.introduction.targetAudience = clarificationAnswers['Target Audience'];
  }
  if (clarificationAnswers['Definitions']) {
    updatedSRS.introduction.definitions = clarificationAnswers['Definitions'];
  }
  if (clarificationAnswers['References']) {
    updatedSRS.introduction.references = clarificationAnswers['References'];
  }
  if (clarificationAnswers['Overview']) {
    updatedSRS.introduction.overview = clarificationAnswers['Overview'];
  }

  // Merge into Overall Description
  if (updatedSRS.overallDescription) {
    Object.keys(updatedSRS.overallDescription).forEach((key) => {
      if (clarificationAnswers[key]) {
        (updatedSRS.overallDescription as any)[key] = clarificationAnswers[key];
      }
    });
  }

  // Merge External Interfaces
  if (updatedSRS.externalInterfaceRequirements) {
    Object.keys(updatedSRS.externalInterfaceRequirements).forEach((key) => {
      if (clarificationAnswers[key]) {
        (updatedSRS.externalInterfaceRequirements as any)[key] = clarificationAnswers[key];
      }
    });
  }

  // Merge System Features
  if (!updatedSRS.systemFeatures.length && clarificationAnswers['System Features']) {
    updatedSRS.systemFeatures = [
      { featureName: clarificationAnswers['System Features'], description: '' },
    ];
  }

  // Merge Non-Functional Requirements
  if (!updatedSRS.nonFunctionalRequirements.length && clarificationAnswers['Non-Functional Requirements']) {
    updatedSRS.nonFunctionalRequirements = [
      { category: 'General', requirement: clarificationAnswers['Non-Functional Requirements'] },
    ];
  }

  // Call parent callback to update state
  onClarificationsSubmit(updatedSRS);

  // Clear local input values
  setClarificationAnswers({});
};



  return (
    <div className="animate-fade-in h-full flex flex-col">
      {/* Header & Export */}
      <div className="mb-6 flex justify-between items-center screen-only flex-shrink-0">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">SRS Dashboard</h1>
        <div className="flex items-center gap-3">
          <button onClick={onReset} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors text-sm">Generate New</button>
          <div className="relative" ref={exportMenuRef}>
            <button onClick={() => setIsExportMenuOpen(prev => !prev)} className="inline-flex items-center gap-2 px-4 py-2 bg-brand-violet text-white rounded-lg hover:bg-brand-violet-700 transition-colors">
              <span>Export</span>
              <ChevronDownIcon className="w-5 h-5" />
            </button>
            {isExportMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl z-10 border dark:border-slate-700 animate-fade-in">
                <button onClick={() => handleExport('pdf')} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-3 rounded-t-lg">
                  <DownloadIcon className="w-4 h-4" /> As PDF
                </button>
                <button onClick={() => handleExport('md')} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-3">
                  <MarkdownIcon className="w-4 h-4" /> As Markdown
                </button>
                <button onClick={() => handleExport('txt')} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-3 rounded-b-lg">
                  <TextIcon className="w-4 h-4" /> As Plain Text
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Clarifications for missing fields */}
      {missingFields.length > 0 && (
        <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900 border border-yellow-300 dark:border-yellow-700 rounded-lg">
          <h2 className="text-lg font-semibold mb-2 text-yellow-800 dark:text-yellow-200">Please provide missing information:</h2>
          {missingFields.map((field, idx) => (
            <div key={idx} className="mb-3">
              <label className="block text-sm font-medium mb-1">{field}</label>
              <input type="text" className="w-full px-3 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-600 dark:text-white"
                value={clarificationAnswers[field] || ''} onChange={(e) => handleClarificationChange(field, e.target.value)} />
            </div>
          ))}
          <button onClick={handleClarificationsSubmitClick} className="mt-2 px-4 py-2 bg-brand-violet text-white rounded-lg hover:bg-brand-violet-700">Submit</button>
        </div>
      )}

      {/* SRS Document Display */}
      <SRSDocumentDisplay srsData={srsData} />
    </div>
  );
};
