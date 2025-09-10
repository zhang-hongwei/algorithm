// SimpleTodoMvp Store 类型定义

export interface SimpleTodoMvpItem {
  id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface SimpleTodoMvpState {
  items: SimpleTodoMvpItem[];
  loading: boolean;
  error: string | null;
}

export interface SimpleTodoMvpActions {
  setState: (newState: Partial<SimpleTodoMvpState>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // CRUD operations
  fetchItems: () => Promise<void>;
  createItem: (data: Omit<SimpleTodoMvpItem, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateItem: (id: string, data: Partial<SimpleTodoMvpItem>) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
}

export type SimpleTodoMvpStore = SimpleTodoMvpState & SimpleTodoMvpActions;

// API 响应类型
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
