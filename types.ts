export enum UserRole {
  Manager = 'Manager',
  Developer = 'Developer',
}

export interface SRSFeature {
  featureName: string;
  description: string;
  userStories?: string[];
}

export interface SRSNonFunctionalRequirement {
  category: string;
  requirement: string;
}

export interface Introduction {
  purpose: string;
  scope: string;
  definitions?: string;
  references?: string;
  overview?: string;
  targetAudience?: string; // ✅ made optional so it matches IEEE but won’t break
}

export interface OverallDescription {
  productPerspective?: string;
  productFunctions?: string;
  userCharacteristics?: string;
  constraints?: string;
  assumptions?: string;
}

export interface ExternalInterfaceRequirements {
  userInterfaces?: string;
  hardwareInterfaces?: string;
  softwareInterfaces?: string;
  communicationInterfaces?: string;
}

export interface SRSData {
  projectName: string;
  introduction: Introduction;
  overallDescription?: OverallDescription;
  systemFeatures: SRSFeature[];
  externalInterfaceRequirements?: ExternalInterfaceRequirements;
  nonFunctionalRequirements: SRSNonFunctionalRequirement[];
  clarificationsNeeded?: string[]; // ✅ existing: follow-up questions

  // Optional: dynamically added fields to track user-provided clarifications
  clarificationAnswers?: Record<string, string>; 
}


export interface HistoryItem extends SRSData {
  id: number;
  generatedAt: string;
}
