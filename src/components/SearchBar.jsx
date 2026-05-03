function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search projects by name or category..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search-input"
      />
      {searchQuery && (
        <button className="clear-btn" onClick={() => setSearchQuery('')}>
          ✕
        </button>
      )}
    </div>
  )
}

export default SearchBar
