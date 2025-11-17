import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './tachyons.css'
import App from './App.tsx'
import { NotebookProvider } from './context/NotebookContext.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <NotebookProvider>
        <App />
      </NotebookProvider>
    </ErrorBoundary>
  </StrictMode>,
)
