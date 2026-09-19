import React from 'react'
import Button from './Button'

// Catches render-time errors anywhere below it in the tree so one broken
// page shows a recoverable message instead of a blank white screen.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // In a real deployment this is where you'd report to an error-tracking
    // service (Sentry, etc). For now, at least keep it visible in dev tools.
    console.error('Unhandled UI error:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false })
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
          <h1 className="text-xl font-bold text-coffee-900">Something went wrong</h1>
          <p className="mt-2 max-w-sm text-coffee-500">
            We hit an unexpected error. Try going back to the homepage — if it
            keeps happening, let us know what you were doing.
          </p>
          <Button onClick={this.handleReset} className="mt-6">
            Back to home
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
