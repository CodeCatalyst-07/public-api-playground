/**
 * UserProfile.jsx — Fetches a random user from the Random User API.
 *
 * Features:
 *  - Displays user's full name, profile picture, email, and country
 *  - Shows additional details: age and phone number
 *  - Loading spinner and error handling
 */
import { useState } from 'react';

// API endpoint for a random user
const USER_API_URL = 'https://randomuser.me/api/';

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetches a random user from the API.
   * The response structure: { results: [{ name, picture, email, location, dob, phone, ... }] }
   */
  async function fetchUser() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(USER_API_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      // The API returns an array with one user in results
      setUser(data.results[0]);
    } catch (err) {
      setError('Failed to fetch user data. Please try again.');
      console.error('UserProfile error:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card card--green">
      {/* Card header */}
      <div className="card__header">
        <div className="card__icon card__icon--green">👤</div>
        <div>
          <h2 className="card__title">Random User</h2>
          <p className="card__desc">Profile data from Random User API</p>
        </div>
      </div>

      {/* Action button */}
      <div className="btn-group">
        <button className="btn btn--green" onClick={fetchUser} disabled={loading}>
          {user ? '🔄 New User' : '👤 Get User'}
        </button>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="spinner-wrapper">
          <div className="spinner spinner--green"></div>
          <span>Finding someone interesting…</span>
        </div>
      )}

      {/* Error state */}
      {error && <div className="error-message">⚠️ {error}</div>}

      {/* User profile display */}
      {user && !loading && (
        <div className="user-profile-card">
          {/* Avatar */}
          <div className="user-avatar-wrapper">
            <img
              src={user.picture.large}
              alt={`${user.name.first} ${user.name.last}`}
            />
          </div>

          {/* Full Name */}
          <h3 className="user-name">
            {user.name.title}. {user.name.first} {user.name.last}
          </h3>

          {/* Detail rows */}
          <div className="user-details">
            <div className="user-detail-row">
              <span className="user-detail-row__label">📧 Email</span>
              <span className="user-detail-row__value">{user.email}</span>
            </div>
            <div className="user-detail-row">
              <span className="user-detail-row__label">🌍 Country</span>
              <span className="user-detail-row__value">{user.location.country}</span>
            </div>
            <div className="user-detail-row">
              <span className="user-detail-row__label">🎂 Age</span>
              <span className="user-detail-row__value">{user.dob.age} years</span>
            </div>
            <div className="user-detail-row">
              <span className="user-detail-row__label">📞 Phone</span>
              <span className="user-detail-row__value">{user.phone}</span>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!user && !loading && !error && (
        <div className="empty-state">
          <span className="empty-state__icon">🌐</span>
          <span className="empty-state__text">
            Click "Get User" to discover a random person!
          </span>
        </div>
      )}
    </section>
  );
}
