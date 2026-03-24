/**
 * JokeGenerator.jsx — Fetches a random joke from the Official Joke API.
 *
 * Features:
 *  - Displays joke setup and punchline
 *  - Shows joke type/category
 *  - "Next Joke" button for re-fetching
 *  - Loading spinner and error handling
 */
import { useState } from 'react';

// API endpoint for a random joke
const JOKE_API_URL = 'https://official-joke-api.appspot.com/random_joke';

export default function JokeGenerator() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetches a random joke from the API.
   * The response includes: { type, setup, punchline, id }
   */
  async function fetchJoke() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(JOKE_API_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      setJoke(data);
    } catch (err) {
      setError('Failed to fetch a joke. Please try again.');
      console.error('JokeGenerator error:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card card--pink">
      {/* Card header */}
      <div className="card__header">
        <div className="card__icon card__icon--pink">😂</div>
        <div>
          <h2 className="card__title">Joke Generator</h2>
          <p className="card__desc">Random jokes from Official Joke API</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="btn-group">
        <button className="btn btn--pink" onClick={fetchJoke} disabled={loading}>
          {joke ? '😂 Next Joke' : '🎭 Get Joke'}
        </button>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="spinner-wrapper">
          <div className="spinner spinner--pink"></div>
          <span>Cooking up a joke…</span>
        </div>
      )}

      {/* Error state */}
      {error && <div className="error-message">⚠️ {error}</div>}

      {/* Joke display */}
      {joke && !loading && (
        <>
          <div className="joke-display">
            <p className="joke-setup">💬 {joke.setup}</p>
            <p className="joke-punchline">👉 {joke.punchline}</p>
          </div>
          {joke.type && <span className="joke-type">🏷️ {joke.type}</span>}
        </>
      )}

      {/* Empty state */}
      {!joke && !loading && !error && (
        <div className="empty-state">
          <span className="empty-state__icon">🎪</span>
          <span className="empty-state__text">
            Click "Get Joke" to hear something funny!
          </span>
        </div>
      )}
    </section>
  );
}
