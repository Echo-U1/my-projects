// TypeData.jsx

// Type Colors and Icons
export const typeColors = {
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
  
  export const typeIconUrls = Object.fromEntries(
    Object.keys(typeColors).map((type) => [
      type,
      `https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/${type}.svg`,
    ])
  );
  
  // Type Descriptions
  export const typeDescriptions = {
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
  