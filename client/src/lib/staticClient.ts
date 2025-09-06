// Static client for fetching pre-built JSON data
export class StaticClient {
  private baseUrl: string;
  
  constructor() {
    // In production, this will be the static files
    // In development, fall back to the API server
    this.baseUrl = process.env.NODE_ENV === 'production' ? '/api' : '/api';
  }
  
  async fetch<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      throw error;
    }
  }
}

export const staticClient = new StaticClient();