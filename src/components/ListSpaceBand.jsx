import React from 'react'
import Container from './Container'
import Button from './Button'

export default function ListSpaceBand() {
  return (
    <section className="bg-coffee-900 py-14 text-white">
      <Container className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="font-display text-2xl font-semibold">
            Run a cafe or coworking space?
          </h2>
          <p className="mt-1 text-white/70">
            Get in touch to list your space on StudySpot PH.
          </p>
        </div>
        <Button
          href="mailto:hello@studyspot.ph?subject=List%20my%20space%20on%20StudySpot%20PH"
          variant="primary"
          className="shrink-0"
        >
          Get in touch
        </Button>
      </Container>
    </section>
  )
}
