import { Load, LoadCreateResponse, LoadListResponse, LoadFilters } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export const loadService = {
  async createLoad(load: Load): Promise<LoadCreateResponse> {
    const response = await fetch(`${API_BASE_URL}/loads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(load),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create load: ${errorText}`);
    }

    return response.json();
  },

  async getLoads(filters: LoadFilters): Promise<LoadListResponse> {
    const params = new URLSearchParams();
    
    if (filters.status) params.append('status', filters.status);
    if (filters.customerId) params.append('customerId', filters.customerId);
    if (filters.pickupDateSearchFrom) params.append('pickupDateSearchFrom', filters.pickupDateSearchFrom);
    if (filters.pickupDateSearchTo) params.append('pickupDateSearchTo', filters.pickupDateSearchTo);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.includeDetails) params.append('includeDetails', 'true');

    const response = await fetch(`${API_BASE_URL}/loads?${params.toString()}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch loads: ${errorText}`);
    }

    return response.json();
  },
};

