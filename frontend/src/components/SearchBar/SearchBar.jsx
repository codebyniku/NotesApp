import React from 'react';
import { CiSearch } from "react-icons/ci";
import { IoClose } from "react-icons/io5";

const SearchBar = ({ searchQuery = "", setSearchQuery = () => {} }) => {
  return (
    <div className="search-bar">
      <CiSearch />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search your notes..."
        className="search-input"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={() => setSearchQuery("")}
          className="clear-search-btn"
          title="Clear search"
        >
          <IoClose />
        </button>
      )}
    </div>
  );
};

export default SearchBar;