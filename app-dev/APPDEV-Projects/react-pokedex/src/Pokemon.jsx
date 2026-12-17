import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

function Pokemon() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hoennPokemon, setHoennPokemon] = useState([]);
  const [showMega, setShowMega] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [searchError, setSearchError] = useState(null);
  const typeColors = {
    bug: '#A8B820',
    dark: '#705848',
    dragon: '#7038F8',
    electric: '#F8D030',
    fairy: '#F0B6BC',
    fighting: '#C03028',
    fire: '#F08030',
    flying: '#A890F0',
    ghost: '#705898',
    grass: '#78C850',
    ground: '#E0C068',
    ice: '#98D8D8',
    normal: '#A8A878',
    poison: '#A040B0',
    psychic: '#F85888',
    rock: '#B8A038',
    steel: '#B8B8D0',
    water: '#6890F0',
  };

  const megaEvolutions = [
    { id: 15, name: 'Mega Beedrill', types: ['Bug', 'Poison'], img: 'https://img.pokemondb.net/sprites/home/normal/beedrill-mega.png' },
    { id: 18, name: 'Mega Pidgeot', types: ['Normal', 'Flying'], img: 'https://img.pokemondb.net/sprites/home/normal/pidgeot-mega.png' },
    { id: 80, name: 'Mega Slowbro', types: ['Water', 'Psychic'], img: 'https://img.pokemondb.net/sprites/home/normal/slowbro-mega.png' },
    { id: 208, name: 'Mega Steelix', types: ['Steel', 'Ground'], img: 'https://img.pokemondb.net/sprites/home/normal/steelix-mega.png' },
    { id: 254, name: 'Mega Sceptile', types: ['Grass', 'Dragon'], img: 'https://img.pokemondb.net/sprites/home/normal/sceptile-mega.png' },
    { id: 260, name: 'Mega Swampert', types: ['Water', 'Ground'], img: 'https://img.pokemondb.net/sprites/home/normal/swampert-mega.png' },
    { id: 302, name: 'Mega Sableye', types: ['Dark', 'Ghost'], img: 'https://img.pokemondb.net/sprites/home/normal/sableye-mega.png' },
    { id: 319, name: 'Mega Sharpedo', types: ['Water', 'Dark'], img: 'https://img.pokemondb.net/sprites/home/normal/sharpedo-mega.png' },
    { id: 323, name: 'Mega Camerupt', types: ['Fire', 'Ground'], img: 'https://img.pokemondb.net/sprites/home/normal/camerupt-mega.png' },
    { id: 334, name: 'Mega Altaria', types: ['Dragon', 'Fairy'], img: 'https://img.pokemondb.net/sprites/home/normal/altaria-mega.png' },
    { id: 362, name: 'Mega Glalie', types: ['Ice'], img: 'https://img.pokemondb.net/sprites/home/normal/glalie-mega.png' },
    { id: 373, name: 'Mega Salamence', types: ['Dragon', 'Flying'], img: 'https://img.pokemondb.net/sprites/home/normal/salamence-mega.png' },
    { id: 376, name: 'Mega Metagross', types: ['Steel', 'Psychic'], img: 'https://img.pokemondb.net/sprites/home/normal/metagross-mega.png' },
    { id: 380, name: 'Mega Latias', types: ['Dragon', 'Psychic'], img: 'https://img.pokemondb.net/sprites/home/normal/latias-mega.png' },
    { id: 381, name: 'Mega Latios', types: ['Dragon', 'Psychic'], img: 'https://img.pokemondb.net/sprites/home/normal/latios-mega.png' },
    { id: 382, name: 'Primal Kyogre', types: ['Water'], img: 'https://img.pokemondb.net/sprites/home/normal/kyogre-primal.png' },
    { id: 383, name: 'Primal Groudon', types: ['Ground', 'Fire'], img: 'https://img.pokemondb.net/sprites/home/normal/groudon-primal.png' },
    { id: 384, name: 'Mega Rayquaza', types: ['Dragon', 'Flying'], img: 'https://img.pokemondb.net/sprites/home/normal/rayquaza-mega.png' },
    { id: 428, name: 'Mega Lopunny', types: ['Normal', 'Fighting'], img: 'https://img.pokemondb.net/sprites/home/normal/lopunny-mega.png' },
    { id: 475, name: 'Mega Gallade', types: ['Psychic', 'Fighting'], img: 'https://img.pokemondb.net/sprites/home/normal/gallade-mega.png' },
    { id: 531, name: 'Mega Audino', types: ['Normal', 'Fairy'], img: 'https://img.pokemondb.net/sprites/home/normal/audino-mega.png' },
    { id: 719, name: 'Mega Diancie', types: ['Rock', 'Fairy'], img: 'https://img.pokemondb.net/sprites/home/normal/diancie-mega.png' },
  ];

   const capitalizeFirstLetter = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  useEffect(() => {
    // Fetch Hoenn Pokémon
    fetch('https://pokeapi.co/api/v2/pokemon?limit=1000')
      .then(response => response.json())
      .then(data => {
        const hoennRegionIds = [...Array(135).keys()].map(i => i + 252);
        const hoennPokemonData = data.results
          .map(pokemon => fetch(pokemon.url).then(res => res.json()))
          .filter((_, index) => hoennRegionIds.includes(index + 1));

        Promise.all(hoennPokemonData).then(pokemonData => {
          setHoennPokemon(pokemonData);
          setLoading(false);
        });
      })
      .catch(error => {
        console.error('Error fetching Hoenn Pokémon:', error);
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
    setLoading(true);
    setSearchError(null);
    if (!searchInput) {
      setError('Please enter a Pokémon name.');
      setLoading(false);
      return;
    }
    fetch(`https://pokeapi.co/api/v2/pokemon/${searchInput.toLowerCase()}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Pokémon does not exist');
        }
        return response.json();
      })
      .then(data => {
        setPokemon(data);
        setLoading(false);
        setSearchError(null);
      })
      .catch(() => {
        setSearchError('Pokémon does not exist');
        setPokemon(null);
        setLoading(false);
      });
  };

  return (
    <div>
      <div className="search-bar">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search Pokémon by name"
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {searchError && <p>{searchError}</p>}
      
      {pokemon && (
        <div>
          <h1>{capitalizeFirstLetter(pokemon.name)}</h1>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p>Height: {pokemon.height}</p>
          <p>Weight: {pokemon.weight}</p>
          <p>Type: {pokemon.types.map(typeInfo => typeInfo.type.name).join(', ')}</p>
        </div>
      )}

      <h2>Hoenn Region Pokémon</h2>
      <div className="pokemon-grid">
        {hoennPokemon.map(pokemon => (
          <div className="pokemon-card" key={pokemon.id}>
            <h3>{capitalizeFirstLetter(pokemon.name)}</h3>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <div className="types">
              {pokemon.types.map(typeInfo => (
                <span
                  key={typeInfo.type.name}
                  className="type"
                  style={{ backgroundColor: typeColors[typeInfo.type.name] }}
                >
                  {capitalizeFirstLetter(typeInfo.type.name)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => setShowMega(prev => !prev)}>
        {showMega ? 'Hide Mega Evolutions' : 'Show Mega Evolutions'}
      </button>
      
      {showMega && (
        <div>
          <h2>Mega Evolutions</h2>
          <div className="pokemon-grid">
            {megaEvolutions.map(mega => (
              <div className="pokemon-card" key={mega.id}>
                <h3>{mega.name}</h3>
                <div className="types">
                  {mega.types.map(type => (
                    <span
                      key={type}
                      className="type"
                      style={{ backgroundColor: typeColors[type.toLowerCase()] }}
                    >
                      {capitalizeFirstLetter(type)}
                    </span>
                  ))}
                </div>
                <img src={mega.img} alt={mega.name} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

Pokemon.propTypes = {
  name: PropTypes.string,
};

export default Pokemon;