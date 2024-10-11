import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

// Type Colors and Icons
const typeColors = {
  fire: "#F08030",
  water: "#6890F0",
  grass: "#78C850",
  electric: "#F8D030",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A98FF3",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  fairy: "#F0B6BC",
  normal: "#A8A878",
};

const typeIconUrls = Object.fromEntries(
  Object.keys(typeColors).map((type) => [
    type,
    `https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/${type}.svg`,
  ])
);


// Type Descriptions
const typeDescriptions = {
  fire: {
    description:
      "Fire-type Pokémon are strong against Bug, Steel, Grass, and Ice types",
    counters: ["water", "rock", "ground"],
  },
  water: {
    description:
      "Water-type Pokémon are strong against Fire, Ground, and Rock types.",
    counters: ["electric", "grass"],
  },
  grass: {
    description:
      "Grass-type Pokémon are strong against Water, Ground, and Rock types.",
    counters: ["fire", "ice", "flying", "bug"],
  },
  electric: {
    description:
      "Electric-type Pokémon are strong against Water and Flying types.",
    counters: ["ground"],
  },
  ice: {
    description:
      "Ice-type Pokémon are strong against Dragon, Flying, Grass, and Ground types.",
    counters: ["fire", "steel", "rock", "fighting"],
  },
  fighting: {
    description:
      "Fighting-type Pokémon are strong against Normal, Ice, Rock, Dark, and Steel types.",
    counters: ["psychic", "fairy"],
  },
  poison: {
    description:
      "Poison-type Pokémon are strong against Grass and Fairy types.",
    counters: ["ground", "psychic"],
  },
  ground: {
    description:
      "Ground-type Pokémon are strong against Fire, Electric, Poison, Rock, and Steel types.",
    counters: ["water", "grass", "ice"],
  },
  flying: {
    description:
      "Flying-type Pokémon are strong against Grass, Fighting, and Bug types.",
    counters: ["electric", "rock", "ice"],
  },
  psychic: {
    description:
      "Psychic-type Pokémon are strong against Fighting and Poison types.",
    counters: ["bug", "ghost", "dark"],
  },
  bug: {
    description:
      "Bug-type Pokémon are strong against Grass, Psychic, and Dark types.",
    counters: ["fire", "flying", "rock"],
  },
  rock: {
    description:
      "Rock-type Pokémon are strong against Fire, Flying, Bug, and Ice types.",
    counters: ["water", "grass", "ground", "steel"],
  },
  ghost: {
    description:
      "Ghost-type Pokémon are strong against Psychic and Ghost types.",
    counters: ["dark", "ghost"],
  },
  dragon: {
    description: "Dragon-type Pokémon are strong against Dragon types.",
    counters: ["ice", "fairy", "dragon"],
  },
  dark: {
    description:
      "Dark-type Pokémon are strong against Psychic and Ghost types.",
    counters: ["fighting", "bug", "fairy"],
  },
  steel: {
    description:
      "Steel-type Pokémon are strong against Rock, Ice, and Fairy types.",
    counters: ["fire", "fighting", "ground"],
  },
  fairy: {
    description:
      "Fairy-type Pokémon are strong against Fighting, Dragon, and Dark types.",
    counters: ["steel", "poison"],
  },
  normal: {
    description: "Normal-type Pokémon have no special strengths.",
    counters: ["fighting"],
  },
};



// Modal Component for Type Descriptions
const Modal = ({ type, onClose }) => {
  if (!type) return null;
  const { description, counters } = typeDescriptions[type];

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${type}`}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        
        <h2>{type.charAt(0).toUpperCase() + type.slice(1)} Type</h2>
        <p>{description}</p>
        <h4>Counters:</h4>
        <ul>
          {counters.map((counter) => (
            <li key={counter}>
              <img
                src={typeIconUrls[counter]}
                alt={counter}
                className="type-icon"
              />
              {counter.charAt(0).toUpperCase() + counter.slice(1)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Main Pokédex Component
const Pokédex = () => {
  const [allPokemon, setAllPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState(null);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [activeType, setActiveType] = useState("all");
  const [activeRegion, setActiveRegion] = useState("all");
  const [modalOpen, setModalOpen] = useState(false); // State for modal visibility

  // Fetch Pokémon Data Up to the Unova Region
  useEffect(() => {
    const fetchAllPokemon = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=649"
        ); // Up to Unova
        const data = await response.json();
        const allPokemonData = await Promise.all(
          data.results.map((pokemon) =>
            fetch(pokemon.url).then((res) => res.json())
          )
        );
        setAllPokemon(allPokemonData);
        setFilteredPokemon(allPokemonData);
      } catch (error) {
        console.error("Error fetching all Pokémon:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllPokemon();
  }, []);
  

  // Handle Type Filtering
  const handleTypeFilter = (type) => {
    setActiveType(type);
    setFilteredPokemon(
      allPokemon.filter((pokemon) => {
        const isRegionMatch =
          activeRegion === "all" ||
          (activeRegion === "kanto" && pokemon.id <= 151) ||
          (activeRegion === "johto" && pokemon.id > 151 && pokemon.id <= 251) ||
          (activeRegion === "hoenn" && pokemon.id > 251 && pokemon.id <= 386) ||
          (activeRegion === "sinnoh" && pokemon.id > 386 && pokemon.id <= 493) ||
          (activeRegion === "unova" && pokemon.id > 493 && pokemon.id <= 649);
  
        return isRegionMatch && (type === "all" || pokemon.types.some((typeObj) => typeObj.type.name === type));
      })
    );
  };

  // Close modal function
  const closeModal = () => {
    setModalOpen(false);
    setSelectedType(null);
  };



    // Handle Region Filtering
    const handleRegionFilter = (region) => {
      setActiveRegion(region);
      setFilteredPokemon(
        allPokemon.filter((pokemon) => {
          if (region === "all") return true; // Show all Pokémon if "all" is selected
  
          // Check if Pokémon belongs to the selected region
          if (region === "kanto" && pokemon.id <= 151) return true;
          if (region === "johto" && pokemon.id > 151 && pokemon.id <= 251) return true;
          if (region === "hoenn" && pokemon.id > 251 && pokemon.id <= 386) return true;
          if (region === "sinnoh" && pokemon.id > 386 && pokemon.id <= 493) return true;
          if (region === "unova" && pokemon.id > 493 && pokemon.id <= 649) return true;
  
          return false; // Exclude Pokémon that do not match the selected region
        })
      );
    };

  return (
    <div style={{ margin: "0 90px", position: "relative", overflow: "hidden" }}>
      <div
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.5)",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: -1,
        }}
      />
      <div className="app-container">
        {loading ? (
          <div className="loading-screen">
            <img
              src="https://fc03.deviantart.net/fs70/f/2013/019/b/6/pokeball_by_zel_duh-d5s04qj.gif"
              alt="Loading..."
              className="pokeball"
            />
            <p className="loading-text">Loading, please wait...</p>
          </div>
        ) : (
          <>
            {/* Region Dropdown */}
             {/* Filter Bar for Region Selection */}
             <div className="filter-bar">
              <button
                onClick={() => handleRegionFilter("all")}
                className={`filter-button ${activeRegion === "all" ? "active" : ""}`}
              >
                All Regions
              </button>
              <button
                onClick={() => handleRegionFilter("kanto")}
                className={`filter-button ${activeRegion === "kanto" ? "active" : ""}`}
              >
                Kanto
              </button>
              <button
                onClick={() => handleRegionFilter("johto")}
                className={`filter-button ${activeRegion === "johto" ? "active" : ""}`}
              >
                Johto
              </button>
              <button
                onClick={() => handleRegionFilter("hoenn")}
                className={`filter-button ${activeRegion === "hoenn" ? "active" : ""}`}
              >
                Hoenn
              </button>
              <button
                onClick={() => handleRegionFilter("sinnoh")}
                className={`filter-button ${activeRegion === "sinnoh" ? "active" : ""}`}
              >
                Sinnoh
              </button>
              <button
                onClick={() => handleRegionFilter("unova")}
                className={`filter-button ${activeRegion === "unova" ? "active" : ""}`}
              >
                Unova
              </button>
            </div>
            {/* Filter Bar for Type Selection */}
            <div className="filter-bar">
              <button
                onClick={() => handleTypeFilter("all")}
                className={`filter-button ${activeType === "all" ? "active" : ""}`}
              >
                All Types
              </button>
              {Object.keys(typeColors).map((type) => (
                <button
                  key={type}
                  onClick={() => handleTypeFilter(type)}
                  className={`filter-button ${activeType === type ? "active" : ""}`}
                  style={{ backgroundColor: typeColors[type] }}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            {/* Pokémon Grid Display */}
            <div className="pokemon-grid">
              {filteredPokemon.length > 0 ? (
                filteredPokemon.map((pokemon) => {
                  const primaryType = pokemon.types[0].type.name;
                  const typeColor = typeColors[primaryType] || "#FFFFFF";

                  return (
                    <div
                      className="pokemon-card"
                      key={pokemon.id}
                      style={{
                        background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5))`,
                        color: "#FFFFFF",
                        border: `1px solid ${typeColor}`,
                        borderRadius: "15px",
                        padding: "10px",
                      }}
                    >
                      <h3 className="pokemon-name">
                        {pokemon.name.charAt(0).toUpperCase() +
                          pokemon.name.slice(1)}
                      </h3>
                      <img
                        src={
                          pokemon.sprites.versions["generation-v"]["black-white"]
                            .animated.front_default
                        }
                        alt={pokemon.name}
                        className="pokemon-sprite"
                      />
                      <div className="types-container">
                      {pokemon.types.map((typeObj) => {
  const typeName = typeObj.type.name;
  return (
    <img
      key={typeName}
      src={typeIconUrls[typeName]}
      alt={typeName}
      onClick={() => {
        setSelectedType(typeName);
        setModalOpen(true); // Open modal when a type icon is clicked
      }}
      className="type-icon"
    />
  );
})}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p>No Pokémon found in the {selectedRegion} region.</p>
              )}
            </div>

            {/* Modal for Type Descriptions */}
            <Modal type={selectedType} onClose={closeModal} />
          </>
        )}
      </div>
    </div>
  );
};

Pokédex.propTypes = {
  allPokemon: PropTypes.array,
};

export default Pokédex;