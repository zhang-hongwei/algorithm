import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { SimpleTodoMvpStore } from './types';
import { simpletodomvpApi } from './api';

const initialState = {
  items: [],
  loading: false,
  error: null,
};

export const useSimpleTodoMvpStore = create<SimpleTodoMvpStore>()(
  devtools(
    (set, get) => ({
      ...initialState,
      
      // 基础状态操作
      setState: (newState) => set(newState),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      
      // 获取列表
      fetchItems: async () => {
        set({ loading: true, error: null });
        try {
          const response = await simpletodomvpApi.getAll();
          if (response.success && response.data) {
            set({ items: response.data, loading: false });
          } else {
            throw new Error(response.error || 'Failed to fetch items');
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Unknown error',
            loading: false 
          });
        }
      },
      
      // 创建项目
      createItem: async (data) => {
        set({ loading: true, error: null });
        try {
          const response = await simpletodomvpApi.create(data);
          if (response.success && response.data) {
            const { items } = get();
            set({ 
              items: [...items, response.data],
              loading: false 
            });
          } else {
            throw new Error(response.error || 'Failed to create item');
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Unknown error',
            loading: false 
          });
        }
      },
      
      // 更新项目
      updateItem: async (id, data) => {
        set({ loading: true, error: null });
        try {
          const response = await simpletodomvpApi.update(id, data);
          if (response.success && response.data) {
            const { items } = get();
            set({ 
              items: items.map(item => item.id === id ? response.data! : item),
              loading: false 
            });
          } else {
            throw new Error(response.error || 'Failed to update item');
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Unknown error',
            loading: false 
          });
        }
      },
      
      // 删除项目
      deleteItem: async (id) => {
        set({ loading: true, error: null });
        try {
          const response = await simpletodomvpApi.delete(id);
          if (response.success) {
            const { items } = get();
            set({ 
              items: items.filter(item => item.id !== id),
              loading: false 
            });
          } else {
            throw new Error(response.error || 'Failed to delete item');
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Unknown error',
            loading: false 
          });
        }
      },
    }),
    {
      name: 'simpletodomvp-store',
    }
  )
);
