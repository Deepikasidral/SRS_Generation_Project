// services/audioSRSService.ts
import fs from 'fs';
import { generateSRS } from './geminiService';
import type { SRSData } from '../types';
import { SpeechClient, protos } from '@google-cloud/speech';

// Initialize Google Speech-to-Text client
const client = new SpeechClient();

export const generateSRSFromAudio = async (filePath: string): Promise<SRSData> => {
  try {
    const file = fs.readFileSync(filePath);
    const audioBytes = file.toString('base64');

    // Correct type is IRecognitionAudio (not IAudio)
    const audio: protos.google.cloud.speech.v1.IRecognitionAudio = { content: audioBytes };

    const config: protos.google.cloud.speech.v1.IRecognitionConfig = {
      encoding: protos.google.cloud.speech.v1.RecognitionConfig.AudioEncoding.LINEAR16,
      languageCode: 'en-US',
    };

    const request: protos.google.cloud.speech.v1.IRecognizeRequest = { audio, config };

    const [response] = await client.recognize(request);
    const transcription = response.results
      ?.map(result => result.alternatives?.[0].transcript || '')
      .join(' ')
      .trim();

    if (!transcription) throw new Error('Audio could not be transcribed.');

    // Pass the text to existing Gemini service
    const srsData = await generateSRS(transcription);
    return srsData;
  } catch (error) {
    console.error('Error generating SRS from audio:', error);
    throw error;
  }
};
