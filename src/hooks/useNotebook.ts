import { useEffect } from 'react';
import { useNotebookContext } from '../context/NotebookContext';
import { Notebook } from '../types';

interface UseNotebookResult {
  notebook: Notebook | null;
  loading: boolean;
  error: string | null;
  loadNotebook: (id: string) => Promise<void>;
}

export const useNotebook = (id?: string): UseNotebookResult => {
  const { currentNotebook, loading, error, loadNotebook } = useNotebookContext();

  useEffect(() => {
    if (id) {
      loadNotebook(id);
    }
  }, [id]);

  return {
    notebook: currentNotebook,
    loading,
    error,
    loadNotebook,
  };
};
