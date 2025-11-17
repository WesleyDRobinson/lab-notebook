import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Notebook, Block } from '../types';
import { apiService, ApiError } from '../services/api.service';

interface NotebookContextType {
  notebooks: Notebook[];
  currentNotebook: Notebook | null;
  loading: boolean;
  error: string | null;
  loadNotebook: (notebookId: string) => Promise<void>;
  loadUserNotebooks: (userId: string) => Promise<void>;
  createNotebook: (title: string, userId: string) => Promise<Notebook | null>;
  updateNotebook: (notebookId: string, title: string) => Promise<void>;
  deleteNotebook: (notebookId: string) => Promise<void>;
  updateBlock: (blockId: string, updates: any) => Promise<void>;
  createBlock: (blockData: any) => Promise<void>;
  deleteBlock: (notebookId: string, blockId: string) => Promise<void>;
  reorderBlocks: (notebookId: string, orderedBlockIds: string[]) => Promise<void>;
  clearError: () => void;
}

const NotebookContext = createContext<NotebookContextType | undefined>(undefined);

export const NotebookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [currentNotebook, setCurrentNotebook] = useState<Notebook | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const handleError = useCallback((err: any) => {
    if (err instanceof ApiError) {
      setError(err.message);
    } else if (err instanceof Error) {
      setError(err.message);
    } else {
      setError('An unknown error occurred');
    }
  }, []);

  const loadNotebook = useCallback(async (notebookId: string) => {
    setLoading(true);
    setError(null);
    try {
      const notebook = await apiService.getNotebookFull(notebookId);
      setCurrentNotebook(notebook);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  const loadUserNotebooks = useCallback(async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const userNotebooks = await apiService.getUserNotebooks(userId);
      setNotebooks(userNotebooks);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  const createNotebook = useCallback(async (title: string, userId: string): Promise<Notebook | null> => {
    setLoading(true);
    setError(null);
    try {
      const notebook = await apiService.createNotebook(title, userId);
      setNotebooks((prev) => [...prev, notebook]);
      return notebook;
    } catch (err) {
      handleError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  const updateNotebook = useCallback(async (notebookId: string, title: string) => {
    setLoading(true);
    setError(null);
    try {
      await apiService.updateNotebook(notebookId, title);

      // Update in local state
      setNotebooks((prev) =>
        prev.map((nb) =>
          (nb.notebook_id || nb.id) === notebookId ? { ...nb, title } : nb
        )
      );

      if (currentNotebook && (currentNotebook.notebook_id || currentNotebook.id) === notebookId) {
        setCurrentNotebook({ ...currentNotebook, title });
      }
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [currentNotebook, handleError]);

  const deleteNotebook = useCallback(async (notebookId: string) => {
    setLoading(true);
    setError(null);
    try {
      await apiService.deleteNotebook(notebookId);

      setNotebooks((prev) =>
        prev.filter((nb) => (nb.notebook_id || nb.id) !== notebookId)
      );

      if (currentNotebook && (currentNotebook.notebook_id || currentNotebook.id) === notebookId) {
        setCurrentNotebook(null);
      }
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [currentNotebook, handleError]);

  const updateBlock = useCallback(async (blockId: string, updates: any) => {
    setError(null);
    try {
      await apiService.updateBlock(blockId, updates);

      // Update block in current notebook
      if (currentNotebook) {
        const updatedBlocks = (currentNotebook.blocks as Block[]).map((block) =>
          (block.block_id || block.id) === blockId ? { ...block, ...updates } : block
        );
        setCurrentNotebook({ ...currentNotebook, blocks: updatedBlocks });
      }
    } catch (err) {
      handleError(err);
      throw err; // Re-throw to allow component to handle
    }
  }, [currentNotebook, handleError]);

  const createBlock = useCallback(async (blockData: any) => {
    setError(null);
    try {
      const newBlock = await apiService.createBlock(blockData);

      // Add block to current notebook
      if (currentNotebook && currentNotebook.notebook_id === blockData.notebook_id) {
        setCurrentNotebook({
          ...currentNotebook,
          blocks: [...currentNotebook.blocks, newBlock],
        });
      }
    } catch (err) {
      handleError(err);
      throw err;
    }
  }, [currentNotebook, handleError]);

  const deleteBlock = useCallback(async (notebookId: string, blockId: string) => {
    setError(null);
    try {
      await apiService.deleteBlock(notebookId, blockId);

      // Remove block from current notebook
      if (currentNotebook && (currentNotebook.notebook_id || currentNotebook.id) === notebookId) {
        const updatedBlocks = (currentNotebook.blocks as any[]).filter(
          (block) => (typeof block === 'string' ? block : (block.block_id || block.id)) !== blockId
        );
        setCurrentNotebook({ ...currentNotebook, blocks: updatedBlocks });
      }
    } catch (err) {
      handleError(err);
      throw err;
    }
  }, [currentNotebook, handleError]);

  const reorderBlocks = useCallback(async (notebookId: string, orderedBlockIds: string[]) => {
    setError(null);
    try {
      await apiService.reorderBlocks(notebookId, orderedBlockIds);

      // Update block order in current notebook
      if (currentNotebook && (currentNotebook.notebook_id || currentNotebook.id) === notebookId) {
        const blockMap = new Map(
          (currentNotebook.blocks as Block[]).map((block) => [
            block.block_id || block.id,
            block,
          ])
        );

        const reorderedBlocks = orderedBlockIds
          .map((id) => blockMap.get(id))
          .filter(Boolean) as Block[];

        setCurrentNotebook({ ...currentNotebook, blocks: reorderedBlocks });
      }
    } catch (err) {
      handleError(err);
      throw err;
    }
  }, [currentNotebook, handleError]);

  const value: NotebookContextType = {
    notebooks,
    currentNotebook,
    loading,
    error,
    loadNotebook,
    loadUserNotebooks,
    createNotebook,
    updateNotebook,
    deleteNotebook,
    updateBlock,
    createBlock,
    deleteBlock,
    reorderBlocks,
    clearError,
  };

  return <NotebookContext.Provider value={value}>{children}</NotebookContext.Provider>;
};

export const useNotebookContext = (): NotebookContextType => {
  const context = useContext(NotebookContext);
  if (context === undefined) {
    throw new Error('useNotebookContext must be used within a NotebookProvider');
  }
  return context;
};
