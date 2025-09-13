// services/pdfSRSService.ts
import fs from 'fs';
import pdfParse from 'pdf-parse';
import { generateSRS } from './geminiService';
import type { SRSData } from '../types';

export const generateSRSFromPDF = async (filePath: string): Promise<SRSData> => {
  try {
    const fileBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(fileBuffer);
    const textContent = data.text;

    if (!textContent) throw new Error('PDF has no extractable text.');

    // Pass the extracted text to Gemini service
    const srsData = await generateSRS(textContent);
    return srsData;
  } catch (error) {
    console.error('Error generating SRS from PDF:', error);
    throw error;
  }
};
