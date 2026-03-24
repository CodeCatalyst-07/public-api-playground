/**
 * App.jsx — Root component for the Public API Playground.
 * Renders the header, a responsive grid of three API cards, and a footer.
 */
import './App.css';
import DogFinder from './components/DogFinder';
import JokeGenerator from './components/JokeGenerator';
import UserProfile from './components/UserProfile';

function App() {
  return (
    <div className="app">
      {/* ---------- Page Header ---------- */}
      <header className="header">
        <h1 className="header__title">Public API Playground</h1>
        <p className="header__subtitle">
          Explore live data from free public APIs — dogs, jokes &amp; random users.
        </p>
      </header>

      {/* ---------- Card Grid ---------- */}
      <main className="card-grid">
        <DogFinder />
        <JokeGenerator />
        <UserProfile />
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        Built with React &amp; public APIs · No external libraries
      </footer>
    </div>
  );
}

export default App;
