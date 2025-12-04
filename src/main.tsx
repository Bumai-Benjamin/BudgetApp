import React from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import ErrorBoundary from './components/ErrorBoundary'
import { syncFromServer } from './store/useStore'
// backend removed: no automatic server sync

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
)

// After the app mounts, attempt to sync from server when an auth token exists.
if (typeof window !== 'undefined') {
  // run async but don't block rendering
  syncFromServer().catch((err) => console.warn('syncFromServer failed', err))
}

// Dev helper: expose an export function on `window` so you can trigger a localStorage export from the console
// Usage (in browser console): `exportLocalData()`
if (typeof window !== 'undefined') {
  ;(window as any).exportLocalData = async () => {
    const mod = await import('./utils/exportLocalData')
    return mod.exportLocalData()
  }
}

// No-op: backend was removed from this project. App remains localStorage-only.
