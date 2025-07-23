export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  institution?: string;
  isAuthenticated: boolean;
  role: 'user' | 'admin' | 'contributor';
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'dataset' | 'document' | 'image' | 'collection';
  creator: string;
  dateCreated: string;
  dateModified: string;
  keywords: string[];
  fileSize?: string;
  downloadCount: number;
  isPublic: boolean;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  resources: Resource[];
  creator: string;
  dateCreated: string;
  isPublic: boolean;
}

export interface SearchFilters {
  query: string;
  type: string;
  dateRange: {
    start: string;
    end: string;
  };
  creator: string;
  keywords: string[];
}

export type Language = 'en' | 'zh' | 'ja' | 'es' | 'fr';

export interface LanguageContent {
  [key: string]: {
    [key in Language]: string;
  };
}