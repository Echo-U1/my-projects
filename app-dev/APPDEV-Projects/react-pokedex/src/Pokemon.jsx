import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

function Pokemon({ name }) {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoennPokemon, setHoennPokemon] = useState([]);

  // Fetching Hoenn region Pokémon on mount
  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=1000')
      .then(response => response.json())
      .then(data => {
        const hoennRegionIds = [...Array(135).keys()].map(i => i + 252); // IDs from 252 to 386
        const hoennPokemonData = data.results
          .map(pokemon => fetch(pokemon.url).then(res => res.json()))
          .filter((_, index) => hoennRegionIds.includes(index + 1));
        
        Promise.all(hoennPokemonData).then(pokemonData => {
          setHoennPokemon(pokemonData);
          setLoading(false); // Set loading to false after fetching Hoenn Pokémon
        });
      })
      .catch(error => {
        console.error('Error fetching Hoenn Pokémon:', error);
        setLoading(false); // Ensure loading is set to false even on error
      });
  }, []);

  // Fetching specific Pokémon details if a name is provided
  useEffect(() => {
    if (name) {
      setLoading(true);
      setError(null);

      fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
        .then(response => {
          if (!response.ok) {
            throw new Error(`Error: ${response.status} ${response.statusText}`);
          }
          return response.json();
        })
        .then(data => {
          setPokemon(data);
          setLoading(false);
        })
        .catch(error => {
          setError(error);
          setLoading(false);
        });
    } else {
      setPokemon(null); // Reset when no name is entered
    }
  }, [name]);

  if (loading && hoennPokemon.length === 0) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div>
      {pokemon && (
        <div>
          <h1>{pokemon.name}</h1>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p>Height: {pokemon.height}</p>
          <p>Weight: {pokemon.weight}</p>
          <p>Type: {pokemon.types.map(typeInfo => typeInfo.type.name).join(', ')}</p>
        </div>
      )}
      <h2>Hoenn Region Pokémon</h2>
      <ul>
        {hoennPokemon.map(pokemon => (
          <li key={pokemon.id}>
            <h3>{pokemon.name}</h3>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          </li>
        ))}
      </ul>
    </div>
  );
}

Pokemon.propTypes = {
  name: PropTypes.string,
};

export default Pokemon;
