import React from 'react';
import SearchBar from '../SearchBar/SearchBar';
import Profil from '../SearchBar/Profil';

const NavBarRight = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className='rightnav'>
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Profil />
    </div>
  );
};

export default NavBarRight;