import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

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

const typeIconUrls = {
  fire: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fire.svg",
  water: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/water.svg",
  grass: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/grass.svg",
  electric: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/electric.svg",
  ice: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ice.svg",
  fighting: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fighting.svg",
  poison: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/poison.svg",
  ground: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ground.svg",
  flying: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/flying.svg",
  psychic: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/psychic.svg",
  bug: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/bug.svg",
  rock: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/rock.svg",
  ghost: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ghost.svg",
  dragon: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dragon.svg",
  dark: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dark.svg",
  steel: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/steel.svg",
  fairy: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fairy.svg",
  normal: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/normal.svg",
};

const typeDescriptions = {
  fire: {
    description: "Fire-type Pokémon are strong against Bug, Steel, Grass, and Ice types",
    counters: ["water", "rock", "ground"]
  },
  water: {
    description: "Water-type Pokémon are strong against Fire, Ground, and Rock types.",
    counters: ["electric", "grass"]
  },
  grass: {
    description: "Grass-type Pokémon are strong against Water, Ground, and Rock types.",
    counters: ["fire", "ice", "flying", "bug"]
  },
  electric: {
    description: "Electric-type Pokémon are strong against Water and Flying types.",
    counters: ["ground"]
  },
  ice: {
    description: "Ice-type Pokémon are strong against Dragon, Flying, Grass, and Ground types.",
    counters: ["fire", "steel", "rock", "fighting"]
  },
  fighting: {
    description: "Fighting-type Pokémon are strong against Normal, Ice, Rock, Dark, and Steel types.",
    counters: ["psychic", "fairy"]
  },
  poison: {
    description: "Poison-type Pokémon are strong against Grass and Fairy types.",
    counters: ["ground", "psychic"]
  },
  ground: {
    description: "Ground-type Pokémon are strong against Fire, Electric, Poison, Rock, and Steel types.",
    counters: ["water", "grass", "ice"]
  },
  flying: {
    description: "Flying-type Pokémon are strong against Grass, Fighting, and Bug types.",
    counters: ["electric", "rock", "ice"]
  },
  psychic: {
    description: "Psychic-type Pokémon are strong against Fighting and Poison types.",
    counters: ["bug", "ghost", "dark"]
  },
  bug: {
    description: "Bug-type Pokémon are strong against Grass, Psychic, and Dark types.",
    counters: ["fire", "flying", "rock"]
  },
  rock: {
    description: "Rock-type Pokémon are strong against Fire, Flying, Bug, and Ice types.",
    counters: ["water", "grass", "ground", "steel"]
  },
  ghost: {
    description: "Ghost-type Pokémon are strong against Psychic and Ghost types.",
    counters: ["dark", "ghost"]
  },
  dragon: {
    description: "Dragon-type Pokémon are strong against Dragon types.",
    counters: ["ice", "fairy", "dragon"]
  },
  dark: {
    description: "Dark-type Pokémon are strong against Psychic and Ghost types.",
    counters: ["fighting", "bug", "fairy"]
  },
  steel: {
    description: "Steel-type Pokémon are strong against Rock, Ice, and Fairy types.",
    counters: ["fire", "fighting", "ground"]
  },
  fairy: {
    description: "Fairy-type Pokémon are strong against Fighting, Dragon, and Dark types.",
    counters: ["steel", "poison"]
  },
  normal: {
    description: "Normal-type Pokémon have no special strengths.",
    counters: ["fighting"]
  },
};

const Modal = ({ type, onClose }) => {
  if (!type) return null;

  const { description, counters } = typeDescriptions[type];

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${type}`}> {/* Use the type as a class here */}
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2>{type.charAt(0).toUpperCase() + type.slice(1)} Type</h2>
        <p>{description}</p>
        <h4>Counters:</h4>
        <ul>
          {counters &&
            counters.map((counter) => (
              <li key={counter}>
                <img src={typeIconUrls[counter]} alt={counter} className="type-icon" />
                {counter.charAt(0).toUpperCase() + counter.slice(1)}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

const Pokédex = () => {
  const [sinnohPokemon, setSinnohPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState(null);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [activeType, setActiveType] = useState("all");
  

  useEffect(() => {
    const sinnohRegionIds = [
      387, 388, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400,
      401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414,
      415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 427, 428,
      429, 430, 431, 432, 433, 434, 435, 436, 437, 438, 439, 440, 441, 442,
      443, 444, 445, 446, 447, 448, 449, 450, 451, 452, 453, 454, 455, 456,
      457, 458, 459, 460, 461, 462, 463, 464, 465, 466, 467, 468, 469, 470,
      471, 472, 473, 474, 475, 476, 477, 478, 479, 480, 481, 482, 483, 484,
      485, 486, 487, 488, 489, 490, 491, 492, 493,
    ];

    const fetchAllPokemon = async () => {
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();

        const sinnohPokemonData = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return res.json();
          })
        );

        const filteredSinnohPokemon = sinnohPokemonData.filter((pokemon) =>
          sinnohRegionIds.includes(pokemon.id)
        );

        setSinnohPokemon(filteredSinnohPokemon);
      } catch (error) {
        console.error("Error fetching Sinnoh Pokémon:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPokemon();
  }, []);

  const handleTypeFilter = (type) => {
    setActiveType(type); // Set the active type for styling
    if (type === "all") {

      setFilteredPokemon(sinnohPokemon); // Show all Pokémon
    } else {
      const filtered = sinnohPokemon.filter((pokemon) =>
        pokemon.types.some((typeObj) => typeObj.type.name === type)
      );
      setFilteredPokemon(filtered);
    }
  };

  const filterButtons = document.querySelectorAll('.filter-button');
filterButtons.forEach(button => {
  if (button.textContent.trim() === 'All') {
    button.style.backgroundColor = 'black'; // Change background color
    button.style.color = 'white'; // Change text color
  }
});

  const handleIconClick = (type) => {
    setSelectedType(type); // Show modal for the clicked type
  };

  const closeModal = () => {
    setSelectedType(null); // Hide modal when closed
  };

  return (
    <div style={{ margin: "0 30px", position: "relative", overflow: "hidden" }}>
      <div
        style={{
          backgroundImage: "url('https://i.redd.it/t6yhmpsrzqi71.png')",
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
      ></div>

      <div style={{ padding: "20px", position: "relative", zIndex: 1 }}>
        {loading ? (
          <div className="loading-screen">
            <img
              src="https://img.pokemondb.net/sprites/home/normal/pokeball.png"
              alt="Loading..."
              className="pokeball"
            />
            <p>Loading Pokémon...</p>
          </div>
        ) : (
          <>
            {/* Filter Bar */}
            <div className="filter-bar">
              <button
                onClick={() => handleTypeFilter("all")}
                className={`filter-button ${activeType === "all" ? "active" : ""}`}
              >
                All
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

            {/* Pokémon Grid */}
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
                        {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                      </h3>
                      <img
                        src={
                          pokemon.sprites.versions["generation-v"]["black-white"].animated.front_default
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
                              onClick={() => handleIconClick(typeName)} 
                              className="type-icon"
                            />
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p>No Pokémon found in the Sinnoh region.</p>
              )}
            </div>
          </>
        )}
      </div>

      {selectedType && <Modal type={selectedType} onClose={closeModal} />}
    </div>
  );
};

Pokédex.propTypes = {
  region: PropTypes.string,
};

export default Pokédex;
