import axios from "axios";

const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

export const getPokemons = async (limit = 20, offset = 0) => {
  const response = await api.get("/pokemon", {
    params: { limit, offset },
  });
  return response.data.results;
};

export const getPokemonsWithDetails = async (limit = 20, offset = 0) => {
  try {
    const basicList = await getPokemons(limit, offset);
    const requests = basicList.map((pokemon) => axios.get(pokemon.url));
    const responses = await Promise.all(requests);
    return responses.map((res) => res.data);
  } catch (error) {
    console.error("Error obtenint detalls dels Pokémon:", error);
    throw error;
  }
};

export const getPokemonByName = async (name) => {
  try {
    const response = await api.get(`/pokemon/${name}`);
    return response.data;
  } catch (error) {
    console.error(`Error obtenint el Pokémon ${name}:`, error);
    throw error;
  }
};