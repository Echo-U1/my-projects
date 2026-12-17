import React from 'react';
import Header from './Header';
import Pokédex from './Pokédex';
import Footer from './Footer';
import './Pokéstyle.css'; // Import CSS

const App = () => {
  return (
    <>
      <Header />
      <Pokédex />
      <Footer />
    </>
  );
};

export default App;
