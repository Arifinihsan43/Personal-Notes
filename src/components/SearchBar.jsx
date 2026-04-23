import React from 'react';

function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Cari catatan..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchQuery && (
        <button
          className="button-clear"
          onClick={() => onSearchChange('')}
          title="Hapus pencarian"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
