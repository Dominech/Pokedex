import { useEffect, useState } from "react";
import { useOutletContext, Link, Outlet } from "react-router";
import { getPokemons } from "../api/api.js";

export default function PokemonList() {
  const { isShiny } = useOutletContext();
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        const data = await getPokemons();
        setPokemons(data);
      } catch (error) {
        console.error("Error cargando los Pokémon", error);
      } finally {
        setLoading(false);
      }
    };
    loadPokemons();
  }, []);

  if (loading) return <div className="loading">CARGANDO BANCO DE DATOS...</div>;

  return (
    <div className="pokedex-layout">
      {/* PANEL DE LA IZQUIERDA */}
      <div className="databank-panel">
        <h3>DATABANK</h3>
        <div className="pokemon-list-scroll">
          {pokemons.map((pokemon) => {
            const pokemonId = pokemon.id || pokemon.url?.split("/").filter(Boolean).pop();
            const spriteUrl = isShiny 
              ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${pokemonId}.png`
              : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

            return (
              <Link 
                to={`/pokemon/${pokemon.name}`} 
                key={pokemon.name} 
                className="pokemon-card"
              >
                <div className="card-avatar-box">
                  <img src={spriteUrl} alt={pokemon.name} className="list-sprite" />
                </div>
                <span className="pokemon-name">{pokemon.name.toUpperCase()}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* PANEL DE LA DERECHA (DETALLES) */}
      <div className="details-panel-container">
        <Outlet context={{ isShiny }} />
      </div>
    </div>
  );
}