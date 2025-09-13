import React, { useState } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface ManagerViewProps {
  onGenerate: (description: string) => void;
  error?: string | null;
}

export const ManagerView: React.FC<ManagerViewProps> = ({ onGenerate, error }) => {
  const [description, setDescription] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedAudio, setUploadedAudio] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description && !uploadedFile && !uploadedAudio) return;

    setIsSubmitting(true);

    const formData = new FormData();
    if (description.trim()) formData.append('description', description.trim());
    if (uploadedFile) formData.append('document', uploadedFile);
    if (uploadedAudio) formData.append('audio', uploadedAudio);

    try {
      const res = await fetch('/api/generate-srs', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.description) {
        onGenerate(data.description);
        setDescription('');
        setUploadedFile(null);
        setUploadedAudio(null);
      } else {
        console.error('No description returned from API');
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-slide-in-up h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Define Project Scope</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Provide a detailed description of your project, or upload a document/audio file to generate the SRS.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm flex-grow flex flex-col">
        {error && (
          <div
            className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600/50 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg relative mb-4"
            role="alert"
          >
            <strong className="font-bold">Generation Failed: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Project Description */}
        <label htmlFor="project-description" className="sr-only">Project Description</label>
        <textarea
          id="project-description"
          rows={6}
          className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-violet focus:border-brand-violet outline-none transition-all flex-grow mb-4"
          placeholder="Describe your project here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "error-message" : undefined}
        />

        {/* Upload Document */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-slate-700 dark:text-slate-200">Upload Project Document (PDF/TXT)</label>
          <input
            type="file"
            accept=".pdf,.txt"
            onChange={(e) => setUploadedFile(e.target.files ? e.target.files[0] : null)}
            className="w-full"
          />
          {uploadedFile && <p className="text-sm mt-1">Uploaded: {uploadedFile.name}</p>}
        </div>

        {/* Upload Audio */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-slate-700 dark:text-slate-200">Upload Voice Recording (MP3/WAV)</label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setUploadedAudio(e.target.files ? e.target.files[0] : null)}
            className="w-full"
          />
          {uploadedAudio && <p className="text-sm mt-1">Uploaded: {uploadedAudio.name}</p>}
        </div>

        {/* Submit Button */}
        <div className="mt-6 text-right">
          <button
            type="submit"
            disabled={isSubmitting || (!description && !uploadedFile && !uploadedAudio)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-violet text-white font-bold rounded-lg shadow-md hover:bg-brand-violet-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          >
            <SparklesIcon className="w-5 h-5" />
            <span>{isSubmitting ? 'Generating...' : 'Generate Document'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
