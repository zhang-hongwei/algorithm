import type { SimpleTodoMvpItem, ApiResponse } from './types';

export const simpletodomvpApi = {
  // 获取所有项目
  async getAll(): Promise<ApiResponse<SimpleTodoMvpItem[]>> {
    try {
      const response = await fetch('/api/module');
      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  },

  // 获取单个项目
  async getById(id: string): Promise<ApiResponse<SimpleTodoMvpItem>> {
    try {
      const response = await fetch(`/api/module/${id}`);
      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  },

  // 创建项目
  async create(data: Omit<SimpleTodoMvpItem, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<SimpleTodoMvpItem>> {
    try {
      const response = await fetch('/api/module', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  },

  // 更新项目
  async update(id: string, data: Partial<SimpleTodoMvpItem>): Promise<ApiResponse<SimpleTodoMvpItem>> {
    try {
      const response = await fetch(`/api/module/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  },

  // 删除项目
  async delete(id: string): Promise<ApiResponse<void>> {
    try {
      const response = await fetch(`/api/module/${id}`, {
        method: 'DELETE',
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error'
      };
    }
  },
};
