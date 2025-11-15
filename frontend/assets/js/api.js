/**
 * API Service Module
 * Handles all API calls to the backend
 */

const API_BASE_URL = 'http://127.0.0.1:5000';

class APIService {
    constructor() {
        this.token = localStorage.getItem('token') || null;
    }

    /**
     * Make HTTP requests with JWT token
     */
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || data.message || 'Error en la solicitud');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    /**
     * Authentication Endpoints
     */

    // Register a new user
    async register(username, password, role = 'user') {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({
                username,
                password,
                role
            })
        });
    }

    // Login user
    async login(username, password) {
        const response = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({
                username,
                password
            })
        });

        if (response.access_token) {
            this.setToken(response.access_token);
        }

        return response;
    }

    // Set and store token
    setToken(token) {
        this.token = token;
        localStorage.setItem('token', token);
    }

    // Clear token
    clearToken() {
        this.token = null;
        localStorage.removeItem('token');
    }

    /**
     * Series Endpoints
     */

    // Get all series
    async getSeries() {
        try {
            return await this.request('/series', {
                method: 'GET'
            });
        } catch (error) {
            console.error('Error fetching series:', error);
            throw error;
        }
    }

    // Get series by ID
    async getSeriesById(id) {
        return this.request(`/series/${id}`, {
            method: 'GET'
        });
    }

    // Create new series (admin only)
    async createSeries(data) {
        return this.request('/series', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    // Update series (admin only)
    async updateSeries(id, data) {
        return this.request(`/series/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    // Delete series (admin only)
    async deleteSeries(id) {
        return this.request(`/series/${id}`, {
            method: 'DELETE'
        });
    }

    /**
     * Statistics Endpoints
     */

    // Get series statistics
    async getStatistics() {
        try {
            return await this.request('/series/stats', {
                method: 'GET'
            });
        } catch (error) {
            // Stats endpoint may not exist
            return { total_series: 0, avg_rating: 0 };
        }
    }

    /**
     * Search Endpoints
     */

    // Search series by platform
    async searchByPlatform(platform) {
        try {
            return await this.request(`/series/search/platform/${platform}`, {
                method: 'GET'
            });
        } catch (error) {
            console.error('Error searching by platform:', error);
            return [];
        }
    }

    // Search series by title (client-side)
    filterSeries(series, query) {
        if (!query) return series;
        
        const lowerQuery = query.toLowerCase();
        return series.filter(s => 
            s.title?.toLowerCase().includes(lowerQuery) ||
            s.description?.toLowerCase().includes(lowerQuery) ||
            s.genre?.toLowerCase().includes(lowerQuery)
        );
    }
}

// Create global API instance
const api = new APIService();
