import { Block } from '../../types';
import { NotebookBlocks } from "./notebookBlocks.tsx";
import { NotebookTabs } from "./notebookTabs.tsx";
import { useNotebook } from "../../hooks/useNotebook";
import { LoadingSpinner } from '../LoadingSpinner';
import { useNotebookContext } from '../../context/NotebookContext';

// Default notebook ID for demo - in production this would come from auth/routing
const DEMO_NOTEBOOK_ID = 'notebook_demo_1';

export const Notebook = () => {
    const { notebook, loading, error } = useNotebook(DEMO_NOTEBOOK_ID);
    const { clearError } = useNotebookContext();

    if (loading && !notebook) {
        return (
            <div className="h-100 bg-washed-green br4 flex items-center justify-center">
                <LoadingSpinner size="large" message="Loading notebook..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="h-100 bg-washed-green br4 flex items-center justify-center">
                <div className="pa4 bg-white br3 shadow-1 mw6">
                    <h2 className="f4 mb3 dark-red">Error loading notebook</h2>
                    <p className="f5 mb3 dark-gray">{error}</p>
                    <button
                        className="ph4 pv2 bg-dark-green white bn br2 pointer"
                        onClick={clearError}
                    >
                        Dismiss
                    </button>
                </div>
            </div>
        );
    }

    if (!notebook) {
        return (
            <div className="h-100 bg-washed-green br4 flex items-center justify-center">
                <p className="f5 dark-gray">No notebook found</p>
            </div>
        );
    }

    return (
        <div className="h-100 bg-washed-green br4">
            <NotebookTabs notebooks={[notebook]} />

            <div className="pa3 bg-washed-green h-100 bt bw2 b--dark-green">
                <NotebookBlocks blocks={notebook.blocks as Block[]} />
            </div>
        </div>
    );
}
