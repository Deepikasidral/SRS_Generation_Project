
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Document, Notification, DocumentStatus } from '../types';
import { documentService } from '../services/documentService';

interface AppContextType {
  documents: Document[];
  loading: boolean;
  theme: 'light' | 'dark';
  apiKey: string;
  notifications: Notification[];
  fetchDocuments: () => void;
  addDocument: (docData: Omit<Document, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Promise<Document>;
  updateDocument: (id: string, updates: Partial<Document>) => Promise<Document>;
  deleteDocument: (id: string) => Promise<void>;
  setTheme: (theme: 'light' | 'dark') => void;
  setApiKey: (key: string) => void;
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [apiKey, setApiKeyState] = useState<string>('');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const storedTheme = localStorage.getItem('srs-theme') as 'light' | 'dark' | null;
    const storedApiKey = localStorage.getItem('srs-api-key');

    if (storedTheme) {
      setThemeState(storedTheme);
      document.documentElement.classList.toggle('dark', storedTheme === 'dark');
    }
    if (storedApiKey) {
      setApiKeyState(storedApiKey);
    }
    fetchDocuments();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchDocuments = useCallback(async () => {
    setLoading(true);
    try {
      const docs = await documentService.getDocuments();
      setDocuments(docs);
    } catch (error) {
      addNotification('Failed to fetch documents', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  const addDocument = async (docData: Omit<Document, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => {
    const newDoc = await documentService.createDocument(docData);
    setDocuments(prev => [...prev, newDoc]);
    return newDoc;
  };

  const updateDocument = async (id: string, updates: Partial<Document>) => {
    const updatedDoc = await documentService.updateDocument(id, updates);
    setDocuments(prev => prev.map(doc => (doc.id === id ? updatedDoc : doc)));
    return updatedDoc;
  };

  const deleteDocument = async (id: string) => {
    await documentService.deleteDocument(id);
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };
  
  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
    localStorage.setItem('srs-theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };
  
  const setApiKey = (key: string) => {
    setApiKeyState(key);
    localStorage.setItem('srs-api-key', key);
  }

  const addNotification = (message: string, type: 'success' | 'error' | 'info') => {
    const newNotification: Notification = {
      id: Date.now(),
      message,
      type,
    };
    setNotifications(prev => [...prev, newNotification]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 5000);
  };
  

  const value = {
    documents,
    loading,
    theme,
    apiKey,
    notifications,
    fetchDocuments,
    addDocument,
    updateDocument,
    deleteDocument,
    setTheme,
    setApiKey,
    addNotification,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
