import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import spacesData from '../data/spaces.json'
import BookingForm from '../components/BookingForm'
import Modal from '../components/Modal'
import Button from '../components/Button'
import Container from '../components/Container'
import Icon, { HeartFilledIcon } from '../components/Icon'
import { useAuth } from '../hooks/useAuth'
import useDocumentHead from '../hooks/useDocumentHead'
import useFavorites from '../hooks/useFavorites'

export default function SpaceDetail() {
  const { spaceId } = useParams()
  const space = spacesData.find((s) => s.id === parseInt(spaceId, 10))
  const { user } = useAuth()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(null)
  const { isFavorite, toggleFavorite } = useFavorites()

  useDocumentHead(
    space
      ? {
          title: `${space.name} — ${space.location}`,
          description: space.description,
          image: space.main_image,
        }
      : { title: 'Space not found' }
  )

  if (!space) {
    return (
      <Container className="py-16 text-center">
        <h2 className="text-xl font-bold text-coffee-900">Space not found</h2>
        <p className="mt-2 text-coffee-500">
          This space may have been removed or the link is incorrect.
        </p>
        <Button to="/" className="mt-6">
          Back to all spaces
        </Button>
      </Container>
    )
  }

  const displayImages = [space.main_image, ...(space.images || [])].slice(0, 3)

  return (
    <Container className="py-10">
      <Link
        to="/"
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-coffee-500 hover:text-terracotta-600"
      >
        <Icon name="chevronRight" className="h-4 w-4 rotate-180" />
        Back to all spaces
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-display text-3xl font-semibold text-coffee-900">{space.name}</h1>
            <button
              type="button"
              onClick={() => toggleFavorite(space.id)}
              aria-pressed={isFavorite(space.id)}
              aria-label={
                isFavorite(space.id)
                  ? `Remove ${space.name} from favorites`
                  : `Save ${space.name} to favorites`
              }
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-terracotta-600 shadow-sm ring-1 ring-border transition-transform hover:scale-110"
            >
              {isFavorite(space.id) ? (
                <HeartFilledIcon className="h-5 w-5" />
              ) : (
                <Icon name="heart" className="h-5 w-5" />
              )}
            </button>
          </div>
          <div className="mt-1 flex items-center gap-1 text-coffee-500">
            <Icon name="mapPin" className="h-4 w-4" />
            {space.location}
          </div>

          {/* Image gallery */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {displayImages.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImage(img)}
                className="overflow-hidden rounded-xl"
              >
                <img
                  src={img}
                  alt={`${space.name} photo ${idx + 1}`}
                  className="h-32 w-full object-cover transition-transform duration-200 hover:scale-105 sm:h-44"
                />
              </button>
            ))}
          </div>

          <p className="mt-6 leading-relaxed text-coffee-700">{space.description}</p>

          <div className="mt-6">
            <h2 className="mb-2 font-bold text-coffee-900">Amenities</h2>
            <div className="flex flex-wrap gap-2">
              {space.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="rounded-full bg-forest-600/10 px-3 py-1 text-sm font-medium text-forest-700"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-coffee-500">
            <Icon name="clock" className="h-4 w-4" />
            Hours: {space.hours}
          </div>
        </div>

        {/* Booking panel */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <div className="mb-4 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-border">
              <div className="text-2xl font-extrabold text-terracotta-600">
                ₱{space.price}
                <span className="ml-1 text-sm font-normal text-coffee-500">/ slot</span>
              </div>
            </div>

            {user ? (
              <BookingForm space={space} />
            ) : (
              <div className="rounded-2xl bg-surface p-5 text-center shadow-sm ring-1 ring-border">
                <p className="mb-3 text-sm text-coffee-500">
                  Log in to book this space.
                </p>
                <Button
                  className="w-full"
                  onClick={() =>
                    navigate('/login', { state: { from: `/space/${space.id}` } })
                  }
                >
                  Log in to book
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedImage && (
        <Modal onClose={() => setSelectedImage(null)}>
          <img
            src={selectedImage}
            alt={`${space.name} enlarged`}
            className="max-h-[75vh] w-full rounded-lg object-contain"
          />
        </Modal>
      )}
    </Container>
  )
}
