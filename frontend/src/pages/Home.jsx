import React, { useState } from 'react';
import NavBar from '../components/NavComponent/Navbar';
import HeroSection from '../components/HeroComponent/HeroSection';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="app-container">
      <NavBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <HeroSection searchQuery={searchQuery} />
    </div>
  );
};

export default Home;