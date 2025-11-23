// Add your API response types here
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

// Example types - adjust based on your CMS-Centropool API structure
export interface ContentItem {
  id: string;
  title: string;
  content?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

