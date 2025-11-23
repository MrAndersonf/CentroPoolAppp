/**
 * API Configuration
 * Update this file with your CMS-Centropool API endpoints and settings
 */

export const API_CONFIG = {
  // Base URL for the CMS-Centropool API
  BASE_URL: process.env.API_BASE_URL || 'https://api.cms-centropool.com',
  
  // API endpoints - update these based on your actual API structure
  ENDPOINTS: {
    // Content endpoints
    CONTENT: '/api/content',
    CONTENT_BY_ID: (id: string) => `/api/content/${id}`,
    
    // User endpoints (if applicable)
    USERS: '/api/users',
    USER_BY_ID: (id: string) => `/api/users/${id}`,
    
    // Add more endpoints as needed
  },
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
  
  // Default headers
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// Example: If you need to configure authentication
export const AUTH_CONFIG = {
  // Token storage key (if using AsyncStorage)
  TOKEN_KEY: '@centropool:auth_token',
  
  // Token refresh endpoint (if applicable)
  REFRESH_ENDPOINT: '/api/auth/refresh',
};

