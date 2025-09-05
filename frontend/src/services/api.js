const API_BASE_URL = 'http://localhost:8000';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        if (response.status === 401) {
          this.clearToken();
          window.location.href = '/login';
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(username, password) {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    this.setToken(data.access_token);
    return data;
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // Project endpoints
  async getProjects(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/projects?${queryString}`);
  }

  async getProject(id) {
    return this.request(`/projects/${id}`);
  }

  async createProject(projectData) {
    return this.request('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async updateProject(id, projectData) {
    return this.request(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    });
  }

  async deleteProject(id) {
    return this.request(`/projects/${id}`, {
      method: 'DELETE',
    });
  }

  // AI endpoints
  async getProjectPlan(projectData) {
    return this.request('/ai/project-plan', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async getTaskSuggestions(suggestionData) {
    return this.request('/ai/task-suggestions', {
      method: 'POST',
      body: JSON.stringify(suggestionData),
    });
  }

  async assessRisks(riskData) {
    return this.request('/ai/risk-assessment', {
      method: 'POST',
      body: JSON.stringify(riskData),
    });
  }

  async analyzeProgress(progressData) {
    return this.request('/ai/progress-analysis', {
      method: 'POST',
      body: JSON.stringify(progressData),
    });
  }

  async createSmartSchedule(scheduleData) {
    return this.request('/ai/smart-schedule', {
      method: 'POST',
      body: JSON.stringify(scheduleData),
    });
  }

  async getGrokSuggestions(query) {
    return this.request(`/ai/grok-suggestions?query=${encodeURIComponent(query)}`);
  }

  async getOpenAIInsights(projectData) {
    return this.request(`/ai/openai-insights?project_data=${encodeURIComponent(projectData)}`);
  }

  // Dashboard endpoint
  async getDashboardData() {
    return this.request('/dashboard');
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export default new ApiService();
