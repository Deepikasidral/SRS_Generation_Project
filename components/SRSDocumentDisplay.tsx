import React from 'react';
import { SRSData, SRSFeature, SRSNonFunctionalRequirement } from '../types';

const SectionTitle: React.FC<{ title: string; printTitle: string }> = ({ title, printTitle }) => (
  <>
    <h2 className="screen-only text-xl font-bold mb-4 text-slate-800 dark:text-white">{title}</h2>
    <h2 className="print-only">{printTitle}</h2>
  </>
);

const Card: React.FC<{ children: React.ReactNode; className?: string; isFeatureCard?: boolean }> = ({ children, className, isFeatureCard }) => (
  <div className={`bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50 srs-print-card ${className} ${isFeatureCard ? 'flex flex-col' : ''}`}>
    {children}
  </div>
);

const IntroductionCard: React.FC<{ srsData: SRSData }> = ({ srsData }) => (
  <Card className="col-span-3 bg-brand-violet text-white dark:bg-brand-violet-700 srs-print-section">
    <div className="print-only"><h2 className="print-only">I. INTRODUCTION</h2></div>
    <div className="space-y-4">
      <div><h4 className="font-semibold text-violet-200 mb-1">Purpose</h4><p className="text-violet-50 opacity-90">{srsData.introduction.purpose}</p></div>
      <div><h4 className="font-semibold text-violet-200 mb-1">Scope</h4><p className="text-violet-50 opacity-90">{srsData.introduction.scope}</p></div>
      <div><h4 className="font-semibold text-violet-200 mb-1">Target Audience</h4><p className="text-violet-50 opacity-90">{srsData.introduction.targetAudience || 'N/A'}</p></div>
      {srsData.introduction.definitions && <div><h4 className="font-semibold text-violet-200 mb-1">Definitions</h4><p>{srsData.introduction.definitions}</p></div>}
      {srsData.introduction.references && <div><h4 className="font-semibold text-violet-200 mb-1">References</h4><p>{srsData.introduction.references}</p></div>}
    </div>
  </Card>
);

export const SRSDocumentDisplay: React.FC<{ srsData: SRSData }> = ({ srsData }) => {
  return (
    <div id="srs-document-printable" className="bg-slate-100 dark:bg-slate-900/50 p-1 rounded-2xl overflow-y-auto flex-grow min-h-[300px]">
      <header className="text-left mb-6 px-2 srs-print-header">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">{srsData.projectName}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Software Requirements Specification</p>
      </header>

      <div className="srs-print-body space-y-6">
        <section className="srs-print-section"><IntroductionCard srsData={srsData} /></section>

        {srsData.overallDescription && (
          <section className="srs-print-section">
            <SectionTitle title="Overall Description" printTitle="II. OVERALL DESCRIPTION" />
            <div className="space-y-4">
              {Object.entries(srsData.overallDescription).map(([key, value], idx) => value && (
                <div key={idx}><h4 className="font-semibold">{key}</h4><p>{value}</p></div>
              ))}
            </div>
          </section>
        )}

        <section className="srs-print-section">
          <SectionTitle title="Functional Requirements / System Features" printTitle="III. FUNCTIONAL REQUIREMENTS" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {srsData.systemFeatures.map((feature: SRSFeature, index: number) => (
              <Card key={index} isFeatureCard>
                <div className="flex-grow">
                  <h3 className="text-lg font-bold mb-2">{feature.featureName}</h3>
                  <p className="text-sm mb-2">{feature.description}</p>
                </div>
                {feature.userStories?.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm mb-2">User Stories:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {feature.userStories.map((story, idx) => <li key={idx}>{story}</li>)}
                    </ul>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </section>

        {srsData.externalInterfaceRequirements && (
          <section className="srs-print-section">
            <SectionTitle title="External Interface Requirements" printTitle="IV. EXTERNAL INTERFACE REQUIREMENTS" />
            <div className="space-y-4">
              {Object.entries(srsData.externalInterfaceRequirements).map(([key, value], idx) => value && (
                <div key={idx}><h4 className="font-semibold">{key}</h4><p>{value}</p></div>
              ))}
            </div>
          </section>
        )}

        <section className="srs-print-section">
          <SectionTitle title="Non-Functional Requirements" printTitle="V. NON-FUNCTIONAL REQUIREMENTS" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {srsData.nonFunctionalRequirements.map((req: SRSNonFunctionalRequirement, idx: number) => (
              <Card key={idx} className="!bg-brand-violet-50 dark:!bg-slate-800">
                <h3 className="text-md font-semibold mb-1">{req.category}</h3>
                <p className="text-sm">{req.requirement}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
