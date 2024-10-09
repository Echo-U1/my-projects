import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Pokemon from "./Pokemon";
import Footer from "./Footer";

function App() {
  const [pokemonName, setPokemonName] = useState();

  return (
    <>
    <div className="App">
      <h1>Pokédex</h1>
      <input
        type="text"
        value={pokemonName}
        onChange={(e) => setPokemonName(e.target.value.toLowerCase())}
        placeholder="Enter Pokémon name"
      />

      <Pokemon name={pokemonName} />
    </div>
     <Footer></Footer>
    </>
  )
}

export default App;
