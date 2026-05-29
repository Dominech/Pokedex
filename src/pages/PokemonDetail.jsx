import { useEffect, useState } from "react";
import { useParams, useOutletContext } from "react-router";
import { getPokemonByName } from "../api/api.js";

const translations = {
  "MEGA-PUNCH": "MEGA-PUÑO",
  "FIRE-PUNCH": "PUÑO FUEGO",
  "THUNDER-PUNCH": "PUÑO TRUENO",
  "SCRATCH": "ARAÑAZO",
  "RAZOR-WIND": "VIENTO CORTANTE",
  "GUST": "TORNADO",
  "WING-ATTACK": "ATAQUE ALA",
  "WHIRLWIND": "REMOLINO",
  "TACKLE": "PLACAJE",
  "GROWL": "GRUÑIDO",
  "ROOST": "RESPIRO",
  "QUICK-ATTACK": "ATAQUE RÁPIDO"
};

export default function PokemonDetail() {
  const { name } = useParams();
  const { isShiny } = useOutletContext(); // <--- Captura si la Pokéball está pulsada
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemonDetails = async () => {
      setLoading(true);
      try {
        const data = await getPokemonByName(name);
        setPokemon(data);
      } catch (error) {
        console.error("Error cargando detalles del Pokémon", error);
      } finally {
        setLoading(false);
      }
    };

    if (name) loadPokemonDetails();
  }, [name]);

  if (loading) return <div className="detail-loading">SYSTEM LOADING...</div>;
  if (!pokemon) return <div className="detail-loading">SELECT A POKÉMON</div>;

  return (
    <div className="pokemon-detail-panel">
      <div className="detail-header">
        <h2>ID #{pokemon?.id} - {pokemon?.name?.toUpperCase()}</h2>
      </div>

      <div className="detail-grid">
        <div className="detail-avatar-box">
          {/* Si isShiny es true, muestra la foto grande Shiny */}
          <img 
            src={isShiny ? pokemon?.sprites?.front_shiny : pokemon?.sprites?.front_default} 
            alt={pokemon?.name} 
            className="detail-sprite"
          />
        </div>

        <div className="detail-stats-box">
          <h3>VITAL STATS</h3>
          {pokemon?.stats?.map((stat) => (
            <div key={stat.stat.name} className="stat-row">
              <span className="stat-name">{stat.stat.name.toUpperCase()}</span>
              <div className="stat-bar-bg">
                <div 
                  className="stat-bar-fill" 
                  style={{ width: `${Math.min(stat.base_stat, 100)}%` }}
                ></div>
              </div>
              <span className="stat-value">{stat.base_stat}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-moves-box">
        <h3>SISTEMA DE MOVIMIENTOS</h3>
        <div className="moves-chips">
          {pokemon?.moves?.slice(0, 4).map((move) => {
            const englishName = move.move.name.toUpperCase();
            const spanishName = translations[englishName] || englishName;
            return (
              <span key={move.move.name} className="move-chip">
                {spanishName}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}