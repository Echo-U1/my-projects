import { useState } from "react";
import Pokemon from "./Pokemon";
import Footer from "./Footer";

function App() {
  const [searchName, setSearchName] = useState('');
  const [inputValue, setInputValue] = useState('');

  const handleSearch = () => {
    setSearchName(inputValue.trim().toLowerCase());
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }s
  };

  return (
    <>
      <div className="App">
        <h1>Pokédex</h1>
        <Pokemon name={searchName} />
      </div>
      <Footer />
    </>
  );
}

export default App;