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
  const [modalOpen, setModalOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [searchedPokemon, setSearchedPokemon] = useState(null);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const maxPokemonId = 649; // Set the max Pokémon ID limit
  const itemsPerPage = 28;

  // Fetch Pokémon Data Up to the Unova Region
  useEffect(() => {
    const fetchAllPokemon = async () => {
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=649");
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

  // Update filteredPokemon whenever activeType or activeRegion changes
  useEffect(() => {
    filterPokemon(activeType, activeRegion);
    setCurrentPage(1); // Reset to the first page when filters change
  }, [activeType, activeRegion]);

  // Calculate the Pokémon to display for the current page
  const indexOfLastPokemon = currentPage * itemsPerPage;
  const indexOfFirstPokemon = indexOfLastPokemon - itemsPerPage;
  const currentPokemon = filteredPokemon.slice(
    indexOfFirstPokemon,
    indexOfLastPokemon
  );

  // Pagination Controls
  const totalPages = Math.ceil(filteredPokemon.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  const fetchPokemon = (query) => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${query}`)
      .then((response) => {
        if (!response.ok) {
          // Handle case when Pokémon is not found
          setSearchedPokemon(null); // Set to null if Pokémon is not found
          return;
        }
        return response.json();
      })
      .then((data) => {
        setSearchedPokemon(data);
      })
      .catch((error) => {
        console.error("Error fetching Pokémon:", error);
        setSearchedPokemon(null);
      });
  };

  

  const handleSearch = (event) => {
    event.preventDefault(); // Prevent default form submission
    setHasSearched(true); // Mark that a search has been attempted
  
    const query = searchInputValue.trim(); // Get the trimmed search input
  
    // Check if the input is a number (ID) or a name (string)
    if (isNaN(query)) {
      // If it's not a number, search by name
      fetchPokemon(query.toLowerCase()); // Ensure case-insensitive search
    } else {
      const id = parseInt(query, 10); // Parse input to integer
      if (id >= 1 && id <= 649) { // Check if ID is within limits (1 to 649)
        fetchPokemon(id); // Search by ID
      } else {
        console.error("Invalid Pokémon ID"); // Log invalid ID
        setSearchedPokemon(null); // Reset if ID is invalid
      }
    }
  };
  
  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  // Handle Filtering for both Type and Region
  const filterPokemon = () => {
    const filtered = allPokemon.filter((pokemon) => {
      const isRegionMatch =
        activeRegion === "all" ||
        (activeRegion === "kanto" && pokemon.id <= 151) ||
        (activeRegion === "johto" && pokemon.id > 151 && pokemon.id <= 251) ||
        (activeRegion === "hoenn" && pokemon.id > 251 && pokemon.id <= 386) ||
        (activeRegion === "sinnoh" && pokemon.id > 386 && pokemon.id <= 493) ||
        (activeRegion === "unova" && pokemon.id > 493 && pokemon.id <= 649);

      const isTypeMatch =
        activeType === "all" ||
        pokemon.types.some((typeObj) => typeObj.type.name === activeType);

      return isRegionMatch && isTypeMatch;
    });
    
    setFilteredPokemon(filtered);
    setCurrentPage(1); // Reset current page to 1 after filtering
  };

  // Handle Type Filtering
  const handleTypeFilter = (type) => {
    setActiveType(type);
    filterPokemon(type, activeRegion); // Apply both type and region filter
  };

  // Handle Region Filtering
  const handleRegionFilter = (region) => {
    setActiveRegion(region);
    filterPokemon(activeType, region); // Apply both type and region filter
  };

  // Close modal function
  const closeModal = () => {
    setModalOpen(false);
    setSelectedType(null);
  };

  return (
    <div className="app-container">
      <div className="background-overlay" />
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
            {/* Filter Bar for Region and Type Selection */}
            <div className="filter-bar">
              <img
                src="https://www.freeiconspng.com/thumbs/pokeball-png/free-pokeball-download-3.png"
                alt="Region Icon"
                className="pokeball-icon"
                onClick={toggleSearch}
              />
              {showSearch && (
                <form onSubmit={handleSearch} className="search-container">
                  {" "}
                  {/* Add class here */}
                  <input
                    type="text"
                    value={searchInputValue}
                    onChange={(e) => setSearchInputValue(e.target.value)}
                    placeholder="Enter Pokémon ID or Name"
                    className="search-input" // Add class for styling
                  />
                  <button type="submit" className="search-button">
                    Search
                  </button>{" "}
                  {/* Add class for styling */}
                </form>
              )}

              {["all", "kanto", "johto", "hoenn", "sinnoh", "unova"].map(
                (region) => (
                  <button
                    key={region}
                    onClick={() => handleRegionFilter(region)}
                    className={`filter-button ${
                      activeRegion === region ? "active" : ""
                    }`}
                  >
                    {region.charAt(0).toUpperCase() + region.slice(1) ||
                      "All Regions"}
                  </button>
                )
              )}
            </div>

            {/* Display searched Pokémon */}
            {hasSearched && searchedPokemon ? (
              <div className="pokemon-info-container">
                <button
                  className="nav-button left-arrow"
                  onClick={() => fetchPokemon(searchedPokemon.id - 1)}
                  disabled={searchedPokemon.id === 1}
                >
                  &lt; {/* Left arrow */}
                </button>

                <div className="pokemon-info">
                  <h2>
                    {searchedPokemon.name.charAt(0).toUpperCase() +
                      searchedPokemon.name.slice(1)}{" "}
                    (ID: {searchedPokemon.id})
                  </h2>
                  <img
                    src={
                      searchedPokemon.sprites.versions["generation-v"][
                        "black-white"
                      ].animated.front_default
                    }
                    alt={searchedPokemon.name}
                    className="pokemon"
                  />
                  <div className="type-container">
                    {searchedPokemon.types.map((type) => (
                      <span
                        key={type.type.name}
                        className={`type-badge type-${type.type.name}`}
                      >
                        {type.type.name.charAt(0).toUpperCase() +
                          type.type.name.slice(1)}
                      </span>
                    ))}
                  </div>
                  <p className="stats">
                    Height: {(searchedPokemon.height / 10).toFixed(1)} m
                  </p>
                  <p className="stats">
                    Weight: {(searchedPokemon.weight / 10).toFixed(1)} kg
                  </p>
                </div>

                <button
                  className="nav-button right-arrow"
                  onClick={() => fetchPokemon(searchedPokemon.id + 1)}
                  disabled={searchedPokemon.id === maxPokemonId}
                >
                  &gt; {/* Right arrow */}
                </button>
              </div>
            ) : hasSearched ? (
              <div className="nullInfo"> <img className="noResult" src="https://static.wikia.nocookie.net/video-game-championship-wrestling/images/1/12/Professor_Oak_Real.png" /> Pokémon does not exist.</div>
            ) : null}

            {/* Filter Bar for Type Selection */}
            <div className="filter-bar">
              <button
                onClick={() => handleTypeFilter("all")}
                className={`filter-button ${
                  activeType === "all" ? "active" : ""
                }`}
              >
                All Types
              </button>
              {Object.keys(typeColors).map((type) => (
                <button
                  key={type}
                  onClick={() => handleTypeFilter(type)}
                  className={`filter-button ${
                    activeType === type ? "active" : ""
                  }`}
                  style={{ backgroundColor: typeColors[type] }}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            {/* Pokémon Grid Display */}
            <div className="pokemon-grid">
              {currentPokemon.length > 0 ? (
                currentPokemon.map((pokemon) => (
                  <div
                    className="pokemon-card"
                    key={pokemon.id}
                    style={{
                      background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5))`,
                      color: "#FFFFFF",
                      border: `1px solid ${
                        typeColors[pokemon.types[0].type.name] || "#FFFFFF"
                      }`,
                      borderRadius: "15px",
                      padding: "10px",
                    }}
                  >
                    <div className="pokemon-id">#{pokemon.id}</div>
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
                      {pokemon.types.map((typeObj) => (
                        <img
                          key={typeObj.type.name}
                          src={typeIconUrls[typeObj.type.name]}
                          alt={typeObj.type.name}
                          onClick={() => {
                            setSelectedType(typeObj.type.name);
                            setModalOpen(true);
                          }}
                          className="type-icon"
                        />
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <p>No Pokémon found in the {selectedRegion} region.</p>
              )}
            </div>

            {/* Pagination Controls */}
            <div className="pagination-controls">
              <button onClick={handlePrevPage} disabled={currentPage === 1}>
                Previous
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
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
  loading: PropTypes.bool,
  selectedType: PropTypes.string,
  filteredPokemon: PropTypes.array,
  activeType: PropTypes.string,
  activeRegion: PropTypes.string,
  modalOpen: PropTypes.bool,
};

export default Pokédex;
