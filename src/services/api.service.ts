import config from '../config/api';
import { Block, Notebook } from '../types';

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

class ApiService {
  private baseUrl: string;
  private timeout: number;

  constructor() {
    this.baseUrl = config.apiBaseUrl;
    this.timeout = config.apiTimeout;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          response.status,
          errorData.error || `HTTP ${response.status}: ${response.statusText}`,
          errorData.details
        );
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof ApiError) {
        throw error;
      }

      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new ApiError(408, 'Request timeout');
        }
        throw new ApiError(0, error.message);
      }

      throw new ApiError(0, 'Unknown error occurred');
    }
  }

  // Notebook endpoints
  async createNotebook(title: string, userId: string): Promise<Notebook> {
    return this.request<Notebook>('/notebooks', {
      method: 'POST',
      body: JSON.stringify({ title, user_id: userId }),
    });
  }

  async getNotebook(notebookId: string): Promise<Notebook> {
    return this.request<Notebook>(`/notebooks/${notebookId}`);
  }

  async getNotebookFull(notebookId: string): Promise<Notebook> {
    return this.request<Notebook>(`/notebooks/${notebookId}/full`);
  }

  async updateNotebook(notebookId: string, title: string): Promise<Notebook> {
    return this.request<Notebook>(`/notebooks/${notebookId}`, {
      method: 'PUT',
      body: JSON.stringify({ title }),
    });
  }

  async deleteNotebook(notebookId: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/notebooks/${notebookId}`, {
      method: 'DELETE',
    });
  }

  async getUserNotebooks(userId: string): Promise<Notebook[]> {
    return this.request<Notebook[]>(`/users/${userId}/notebooks`);
  }

  async reorderBlocks(
    notebookId: string,
    orderedBlockIds: string[]
  ): Promise<{ message: string }> {
    return this.request<{ message: string }>(
      `/notebooks/${notebookId}/blocks/reorder`,
      {
        method: 'PUT',
        body: JSON.stringify({ ordered_block_ids: orderedBlockIds }),
      }
    );
  }

  async getNotebookVersions(notebookId: string): Promise<any[]> {
    return this.request<any[]>(`/notebooks/${notebookId}/versions`);
  }

  async getNotebookVersion(notebookId: string, versionIndex: number): Promise<any> {
    return this.request<any>(`/notebooks/${notebookId}/versions/${versionIndex}`);
  }

  async restoreNotebookVersion(
    notebookId: string,
    versionIndex: number
  ): Promise<any> {
    return this.request<any>(
      `/notebooks/${notebookId}/versions/${versionIndex}/restore`,
      {
        method: 'POST',
      }
    );
  }

  // Block endpoints
  async createBlock(blockData: {
    type: Block['type'];
    content: any;
    items?: any[];
    notebook_id: string;
    parent_block_id?: string;
    position?: number;
  }): Promise<Block> {
    return this.request<Block>('/blocks', {
      method: 'POST',
      body: JSON.stringify(blockData),
    });
  }

  async updateBlock(
    blockId: string,
    updates: {
      content?: any;
      items?: any[];
      position?: number;
      parent_block_id?: string;
    }
  ): Promise<Block> {
    return this.request<Block>(`/blocks/${blockId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteBlock(notebookId: string, blockId: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(
      `/notebooks/${notebookId}/blocks/${blockId}`,
      {
        method: 'DELETE',
      }
    );
  }

  async getBlockVersions(blockId: string): Promise<any[]> {
    return this.request<any[]>(`/blocks/${blockId}/versions`);
  }

  async getBlockVersion(blockId: string, versionIndex: number): Promise<any> {
    return this.request<any>(`/blocks/${blockId}/versions/${versionIndex}`);
  }

  async restoreBlockVersion(blockId: string, versionIndex: number): Promise<any> {
    return this.request<any>(`/blocks/${blockId}/versions/${versionIndex}/restore`, {
      method: 'POST',
    });
  }
}

export const apiService = new ApiService();
export { ApiError };
