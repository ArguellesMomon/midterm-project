import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import spacesData from "../data/spaces.json";
import BookingForm from "../components/BookingForm";
import { useAuth } from "../contexts/AuthContext"; // ✅ import auth

export default function SpaceDetail() {
  const { spaceId } = useParams();
  const space = spacesData.find((s) => s.id === parseInt(spaceId, 10));
  const { user } = useAuth(); // ✅ check user
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null); // ✅ modal state

  if (!space) {
    return <div className="container">Space not found</div>;
  }

  // Combine main image + first 2 images from "images"
  const displayImages = [space.main_image, ...(space.images || [])].slice(0, 3);

  return (
    <main className="container">
      <div className="card">
        <h2
          style={{
            fontSize: "1.8rem",
            fontWeight: "600",
            marginBottom: "3px",
            letterSpacing: "0.3px",
            lineHeight: "1.2",
            fontFamily: "'Poppins', sans-serif",
            color: "#ffffff",
          }}
        >
          {space.name}
        </h2>

        <div className="meta">{space.location}</div>

        {/* Image Grid */}
        <div className="grid" style={{ marginTop: "12px" }}>
          {displayImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${space.name} ${idx + 1}`}
              onClick={() => setSelectedImage(img)} // ✅ click to preview
              style={{
                width: "100%",
                borderRadius: "8px",
                objectFit: "cover",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        <p style={{ marginTop: 10 }}>{space.description}</p>
        <div style={{ marginTop: 8 }}>
          <strong>Amenities:</strong> {space.amenities.join(", ")}
        </div>
        <div style={{ marginTop: 8 }} className="meta">
          Price: ₱{space.price}
        </div>
        <div style={{ marginTop: 8 }} className="meta">
          Hours: {space.hours}
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        {user ? (
          <BookingForm space={space} />
        ) : (
          <button
            className="button"
            style={{
              backgroundColor: "#b87333", // match your other buttons
              color: "#ffffff",
              padding: "8px 16px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#a0602c")
            } // slightly darker on hover
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#b87333")
            }
            onClick={() => navigate("/login")}
          >
            Log in to book
          </button>
        )}
      </div>

      {/* ✅ Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)} // close when clicking outside
        >
          <div
            className="relative w-[90vw] h-[80vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()} // stop closing when clicking image
          >
            <button
              className="absolute top-4 right-6 text-white text-3xl font-bold hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="Preview"
              className="rounded-lg shadow-lg w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
