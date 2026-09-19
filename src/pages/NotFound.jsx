import React from 'react'
import Container from '../components/Container'
import Button from '../components/Button'
import useDocumentHead from '../hooks/useDocumentHead'

export default function NotFound() {
  useDocumentHead({ title: 'Page not found' })
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center py-16">
      <div className="font-display text-6xl font-semibold text-terracotta-600">404</div>
      <h1 className="mt-2 font-display text-xl font-semibold text-coffee-900">Page not found</h1>
      <p className="mt-2 max-w-sm text-coffee-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Button to="/" className="mt-6">
        Back to home
      </Button>
    </Container>
  )
}
