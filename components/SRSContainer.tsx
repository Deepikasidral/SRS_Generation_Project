import React from 'react';
import { DeveloperView } from './DeveloperView';
import { SRSData } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const SRSContainer: React.FC<{ initialSRS: SRSData }> = ({ initialSRS }) => {
  // Persist SRS data using localStorage
  const [srsData, setSrsData] = useLocalStorage<SRSData>('srsData', initialSRS);

  // Reset SRS to initial
  const handleReset = () => setSrsData(initialSRS);

  // Handle clarification submissions (now receives updated SRS)
  const handleClarificationsSubmit = (updatedSRS: SRSData) => {
    setSrsData(updatedSRS); // triggers re-render & persists
  };

  return (
    <DeveloperView
      srsData={srsData}
      onReset={handleReset}
      onClarificationsSubmit={handleClarificationsSubmit}
    />
  );
};

export default SRSContainer;
