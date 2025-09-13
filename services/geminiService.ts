import { GoogleGenAI, Type } from "@google/genai";
import type { SRSData } from "../types";

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a mock service.");
}

const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;

/**
 * IEEE 830 style SRS schema
 */
const ieeeSrsSchema = {
  type: Type.OBJECT,
  properties: {
    projectName: { type: Type.STRING, description: "The official name of the project." },

    introduction: {
      type: Type.OBJECT,
      properties: {
        purpose: { type: Type.STRING },
        scope: { type: Type.STRING },
        definitions: { type: Type.STRING },
        references: { type: Type.STRING },
        overview: { type: Type.STRING },
      },
      required: ["purpose", "scope"],
    },

    overallDescription: {
      type: Type.OBJECT,
      properties: {
        productPerspective: { type: Type.STRING },
        productFunctions: { type: Type.STRING },
        userCharacteristics: { type: Type.STRING },
        constraints: { type: Type.STRING },
        assumptions: { type: Type.STRING },
      },
    },

    systemFeatures: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          featureName: { type: Type.STRING },
          description: { type: Type.STRING },
          userStories: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["featureName", "description"],
      },
    },

    externalInterfaceRequirements: {
      type: Type.OBJECT,
      properties: {
        userInterfaces: { type: Type.STRING },
        hardwareInterfaces: { type: Type.STRING },
        softwareInterfaces: { type: Type.STRING },
        communicationInterfaces: { type: Type.STRING },
      },
    },

    nonFunctionalRequirements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          requirement: { type: Type.STRING },
        },
      },
    },

    clarificationsNeeded: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Questions to ask the user if important IEEE sections are missing.",
    },
  },
  required: ["projectName", "introduction", "systemFeatures", "nonFunctionalRequirements"],
};

/**
 * Mock IEEE-style SRS for testing without API key
 */
const mockSrsData: SRSData = {
  projectName: "Mock Project: Vehicle Service Management System",
  introduction: {
    purpose: "To streamline and digitize vehicle servicing operations.",
    scope: "Covers customer booking, vehicle tracking, service scheduling, billing, and history management. Excludes spare parts inventory in v1.",
    definitions: "SRS = Software Requirements Specification; UI = User Interface.",
    references: "IEEE 830 Standard.",
    overview: "This system automates service center operations and enhances customer experience.",
  },
  overallDescription: {
    productPerspective: "This is a standalone web application integrated with payment APIs.",
    productFunctions: "Booking, service status tracking, billing, report generation.",
    userCharacteristics: "End-users: vehicle owners; Admins: service managers.",
    constraints: "Web-only for version 1, no mobile app.",
    assumptions: "Users have internet access; staff trained for usage.",
  },
  systemFeatures: [
    {
      featureName: "Online Service Booking",
      description: "Allows customers to schedule service appointments online.",
      userStories: [
        "As a customer, I want to book service slots online, so that I can avoid long waits.",
      ],
    },
  ],
  externalInterfaceRequirements: {
    userInterfaces: "Web UI with responsive design.",
    hardwareInterfaces: "Standard PC or mobile device.",
    softwareInterfaces: "Integration with payment gateway and database.",
    communicationInterfaces: "HTTPS for secure communication.",
  },
  nonFunctionalRequirements: [
    { category: "Performance", requirement: "System should handle 1000 concurrent users." },
    { category: "Security", requirement: "Data encrypted at rest and in transit." },
  ],
};

/**
 * Generate IEEE SRS document
 */
export const generateSRS = async (projectDescription: string): Promise<SRSData> => {
  if (!ai) {
    console.log("Using mock SRS generation service.");
    return new Promise((resolve) => setTimeout(() => resolve(mockSrsData), 2000));
  }

  try {
    const prompt = `
You are a senior software architect. Generate a Software Requirements Specification (SRS) in **IEEE 830 standard format**.

Project Description: "${projectDescription}"

Required structure:
1. Introduction (Purpose, Scope, Definitions, References, Overview)
2. Overall Description (Product Perspective, Product Functions, User Characteristics, Constraints, Assumptions)
3. System Features (detailed with descriptions and user stories)
4. External Interface Requirements (UI, hardware, software, communication)
5. Non-functional Requirements (Performance, Security, Usability, Reliability, Maintainability)

⚠️ IMPORTANT: If any required information is missing, do not invent it.  
Instead, return a JSON with a field "clarificationsNeeded" listing questions to ask the user.  
Otherwise, return a valid IEEE-compliant SRS JSON following the provided schema.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: ieeeSrsSchema,
      },
    });

    const jsonString = response.text.trim();
    const srsData: SRSData = JSON.parse(jsonString);

    return srsData;
  } catch (error) {
    console.error("Error generating SRS document:", error);
    throw new Error("Failed to generate SRS document from API. Please check your prompt or API key.");
  }
};
