import { useEffect, useMemo, useRef, useState } from "react";
import ScreenArtwork from "./ScreenArtwork";
import { categories, screenIdeas, type ScreenIdea } from "./data";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

function DetailDialog({ idea, onClose }: { idea: ScreenIdea; onClose: () => void }) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("dialog-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("dialog-open");
    };
  }, [onClose]);

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close details">
          <CloseIcon />
        </button>
        <div className="detail-art"><ScreenArtwork idea={idea} large /></div>
        <div className="detail-copy">
          <span className="eyebrow">{idea.category} · ILLUSTRATIVE CONCEPT</span>
          <h2 id="detail-title">{idea.screen}</h2>
          <p className="detail-app">A screen idea for <strong>{idea.app}</strong></p>
          <p className="detail-note">{idea.note}</p>
          <div className="detail-tags">{idea.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="detail-disclaimer">This is an original UI study made for this demo library, not a screenshot of a real app.</div>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All screens");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("popular");
  const [shownCount, setShownCount] = useState(12);
  const [selectedIdea, setSelectedIdea] = useState<ScreenIdea | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target as HTMLElement | null;
        if (target?.isContentEditable || target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", focusSearch);
    return () => document.removeEventListener("keydown", focusSearch);
  }, []);

  const filteredIdeas = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const matching = screenIdeas.filter((idea) => {
      const matchesCategory = activeCategory === "All screens" || idea.category === activeCategory;
      const searchable = [idea.app, idea.screen, idea.category, idea.note, ...idea.tags].join(" ").toLowerCase();
      return matchesCategory && (!searchTerm || searchable.includes(searchTerm));
    });

    return sortOrder === "popular"
      ? matching.sort((a, b) => b.likes - a.likes)
      : matching.sort((a, b) => a.id - b.id);
  }, [activeCategory, query, sortOrder]);

  const visibleIdeas = filteredIdeas.slice(0, shownCount);
  const resetFilters = () => {
    setActiveCategory("All screens");
    setQuery("");
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Screeny home">
          <span className="wordmark-icon"><i /><i /><i /></span>
          <span>screeny<span className="wordmark-dot">.</span></span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a className="nav-active" href="#gallery">Explore</a>
          <a href="#about">About</a>
        </nav>
        <a className="github-link" href="https://github.com/carlosjzflores69x/screeny-mcscreenface" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-6.9 0C5.4 1.1 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" /></svg>
          <span>Open source</span>
          <span className="github-arrow">↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="about">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-spark">✳</span> A LITTLE LIBRARY OF UI IDEAS</div>
            <h1>Good screens.<br /><span>Good starting points.</span></h1>
            <p>A pocket-sized gallery of mobile interface ideas to spark whatever you're making next.</p>
            <a className="hero-cta" href="#gallery">Find your next idea <span>↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-note note-one">a little<br />inspiration</div>
            <div className="hero-mini mini-back"><span>GOOD<br />FORM</span><i /></div>
            <div className="hero-mini mini-front"><span>take a<br />moment.</span><i /></div>
            <div className="hero-star star-a">✳</div>
            <div className="hero-star star-b">✦</div>
            <div className="hero-note note-two">made with<br />curiosity ♡</div>
          </div>
        </section>

        <section className="gallery-section" id="gallery">
          <div className="gallery-intro">
            <div>
              <span className="eyebrow">THE INSPIRATION BOARD</span>
              <h2>A good place to start.</h2>
              <p>Original, illustrative screen studies — here to get your ideas moving.</p>
            </div>
            <div className="gallery-count"><span className="count-dot" /> {screenIdeas.length} little ideas <span>and counting</span></div>
          </div>

          <div className="toolbar">
            <div className="category-list" role="group" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  className={`category-chip${activeCategory === category ? " selected" : ""}`}
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => {
                    setActiveCategory(category);
                    setShownCount(12);
                  }}
                >
                  {category === "All screens" && <span className="all-chip-icon">✳</span>}
                  {category}
                </button>
              ))}
            </div>
            <div className="gallery-controls">
              <label className="search-box">
                <SearchIcon />
                <input
                  ref={searchInputRef}
                  aria-label="Search screens"
                  type="search"
                  placeholder="Search ideas..."
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setShownCount(12);
                  }}
                />
                <kbd>/</kbd>
              </label>
              <label className="sort-select">
                <span>Sort:</span>
                <select aria-label="Sort screens" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                  <option value="popular">Popular</option>
                  <option value="latest">Latest</option>
                </select>
                <span className="select-chevron">⌄</span>
              </label>
            </div>
          </div>

          <div className="result-line" aria-live="polite">
            <span>{filteredIdeas.length ? `Showing ${visibleIdeas.length} of ${filteredIdeas.length} screen ideas` : "No screen ideas found"}</span>
            {(activeCategory !== "All screens" || query) && <button type="button" onClick={resetFilters}>Clear filters <span>×</span></button>}
          </div>

          {visibleIdeas.length > 0 ? (
            <div className="design-grid">
              {visibleIdeas.map((idea, index) => (
                <button className="design-card" type="button" key={idea.id} onClick={() => setSelectedIdea(idea)} aria-label={`View ${idea.screen} by ${idea.app}`}>
                  <div className="card-art">
                    <ScreenArtwork idea={idea} />
                    <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="card-open">↗</span>
                    <span className="demo-stamp">DEMO STUDY</span>
                  </div>
                  <div className="card-copy">
                    <div className="card-title-row">
                      <div><h3>{idea.screen}</h3><span>{idea.app}</span></div>
                      <span className="card-like"><i>♡</i> {idea.likes}</span>
                    </div>
                    <div className="card-meta"><span className="category-label">{idea.category}</span><span className="meta-dot">·</span><span>Illustrative concept</span></div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>✳</span>
              <h3>Nothing on this page just yet.</h3>
              <p>Try a different search or take a peek at all the ideas.</p>
              <button type="button" onClick={resetFilters}>Show all ideas</button>
            </div>
          )}

          {visibleIdeas.length < filteredIdeas.length && (
            <button className="load-more" type="button" onClick={() => setShownCount((count) => count + 6)}>
              Find a few more <span>↓</span>
            </button>
          )}
        </section>

        <section className="closing-note">
          <span className="closing-flower">✳</span>
          <div><h2>Make something lovely.</h2><p>These are ideas, not rules. Take what helps and make it your own.</p></div>
          <a href="#gallery">Back to the ideas ↑</a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#"><span className="wordmark-icon"><i /><i /><i /></span><span>screeny<span className="wordmark-dot">.</span></span></a>
        <span>Made for curious makers. All screen concepts are original demo illustrations.</span>
        <a href="https://github.com/carlosjzflores69x/screeny-mcscreenface" target="_blank" rel="noreferrer">MIT licensed <span>↗</span></a>
      </footer>

      {selectedIdea && <DetailDialog idea={selectedIdea} onClose={() => setSelectedIdea(null)} />}
    </div>
  );
}

export default App;
