import { useEffect } from 'react'

const DEFAULT_TITLE = 'StudySpot PH — Find & Book Study Spaces'
const DEFAULT_DESCRIPTION =
  'StudySpot PH helps you discover and book cafes, coworking spaces, and study hubs across the Philippines.'
const SITE_NAME = 'StudySpot PH'

function setMeta(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

// Updates the document title and social-share metadata per page. Resets to
// the site defaults on unmount so navigating away doesn't leave a stale
// space name in the tab title or in a link someone shares afterward.
export default function useDocumentHead({ title, description, image }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
    const desc = description || DEFAULT_DESCRIPTION

    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:type', 'website')
    if (image) {
      setMeta('property', 'og:image', image)
    }

    return () => {
      document.title = DEFAULT_TITLE
      setMeta('name', 'description', DEFAULT_DESCRIPTION)
      setMeta('property', 'og:title', DEFAULT_TITLE)
      setMeta('property', 'og:description', DEFAULT_DESCRIPTION)
    }
  }, [title, description, image])
}
