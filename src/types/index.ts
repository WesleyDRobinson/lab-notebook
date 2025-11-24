export interface Block {
  id?: string;
  block_id?: string;
  type: 'paragraph' | 'list' | 'checklist' | 'chemical';
  content?: any;
  items?: any[];
  position?: number;
  parent_block_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Notebook {
  id?: string;
  notebook_id?: string;
  title: string;
  user_id?: string;
  blocks: (Block | string)[];
  created_at?: string;
  updated_at?: string;
  previous_blocks?: any[];
}

export interface NotebookVersion {
  version_index: number;
  updated_at: string;
  action: 'autosave' | 'published' | 'manual';
  user_id?: string;
  block_count: number;
}

export interface BlockVersion {
  version_index: number;
  updated_at: string;
  position?: number;
  parent_block_id?: string;
}

export interface ApiErrorResponse {
  error: string;
  details?: any;
}
