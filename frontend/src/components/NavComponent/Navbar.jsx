import React from 'react';
import NavBarLeft from "./NavBarLeft";
import NavBarRight from "./NavBarRight";

const NavBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className='navbar'>
      <NavBarLeft />
      <NavBarRight searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
    </div>
  );
};

export default NavBar;