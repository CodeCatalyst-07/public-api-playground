/**
 * DogFinder.jsx — Fetches a random dog image from the Dog CEO API.
 *
 * Features:
 *  - Displays a random dog image
 *  - Extracts and shows the breed name from the image URL
 *  - "Copy Image URL" button with visual feedback
 *  - Loading spinner and error handling
 */
import { useState } from 'react';

// API endpoint for a random dog image
const DOG_API_URL = 'https://dog.ceo/api/breeds/image/random';

/**
 * Extracts a human-readable breed name from the Dog CEO image URL.
 * URL pattern: https://images.dog.ceo/breeds/{breed}/image.jpg
 * Sub-breeds appear as "breed-subbreed", which we format as "Subbreed Breed".
 */
function extractBreedName(url) {
  try {
    const parts = url.split('/breeds/')[1].split('/')[0];
    const segments = parts.split('-');
    // Reverse so sub-breed comes first (e.g., "poodle-toy" → "Toy Poodle")
    return segments
      .reverse()
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
  } catch {
    return 'Unknown Breed';
  }
}

export default function DogFinder() {
  const [dogImage, setDogImage] = useState(null);
  const [breed, setBreed] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  /**
   * Fetches a random dog image from the API.
   * Updates state for image URL, breed, loading, and error.
   */
  async function fetchDog() {
    setLoading(true);
    setError(null);
    setCopied(false);

    try {
      const response = await fetch(DOG_API_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      setDogImage(data.message);
      setBreed(extractBreedName(data.message));
    } catch (err) {
      setError('Failed to fetch a dog image. Please try again.');
      console.error('DogFinder error:', err);
    } finally {
      setLoading(false);
    }
  }

  /**
   * Copies the current dog image URL to the clipboard.
   * Shows a brief "Copied!" confirmation.
   */
  async function copyUrl() {
    if (!dogImage) return;
    try {
      await navigator.clipboard.writeText(dogImage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: some browsers restrict clipboard in non-HTTPS contexts
      setError('Could not copy to clipboard.');
    }
  }

  return (
    <section className="card card--blue">
      {/* Card header */}
      <div className="card__header">
        <div className="card__icon card__icon--blue">🐶</div>
        <div>
          <h2 className="card__title">Dog Finder</h2>
          <p className="card__desc">Random dog images from Dog CEO API</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="btn-group">
        <button className="btn btn--blue" onClick={fetchDog} disabled={loading}>
          {dogImage ? '🔄 New Dog' : '🐕 Get Dog'}
        </button>
        {dogImage && (
          <button className="btn btn--outline" onClick={copyUrl}>
            📋 Copy URL
            {copied && <span className="copied-toast">Copied!</span>}
          </button>
        )}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="spinner-wrapper">
          <div className="spinner"></div>
          <span>Fetching a good boy…</span>
        </div>
      )}

      {/* Error state */}
      {error && <div className="error-message">⚠️ {error}</div>}

      {/* Dog image display */}
      {dogImage && !loading && (
        <>
          <div className="dog-image-wrapper">
            <img src={dogImage} alt={`A ${breed} dog`} />
          </div>
          <span className="breed-badge">🦴 {breed}</span>
        </>
      )}

      {/* Empty state */}
      {!dogImage && !loading && !error && (
        <div className="empty-state">
          <span className="empty-state__icon">🐾</span>
          <span className="empty-state__text">
            Click "Get Dog" to discover a random pup!
          </span>
        </div>
      )}
    </section>
  );
}
