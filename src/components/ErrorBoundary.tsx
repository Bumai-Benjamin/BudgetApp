import React from 'react'

type State = { hasError: boolean; error?: Error | null }

export default class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: any) {
    // Log to console; in prod send to logging
    // eslint-disable-next-line no-console
    console.error('Uncaught error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-red-50">
          <div className="max-w-2xl bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-2 text-red-600">Something went wrong</h2>
            <div className="text-sm text-slate-700 mb-4">An unexpected error occurred while rendering the app.</div>
            <pre className="text-xs overflow-auto p-2 bg-slate-100 rounded">{String(this.state.error && this.state.error.stack)}</pre>
          </div>
        </div>
      )
    }
    return this.props.children as any
  }
}
