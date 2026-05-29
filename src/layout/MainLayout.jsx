import { useState } from "react";
import { Link, Outlet } from "react-router";
import "../App.css";

export default function MainLayout() {
  const [isShiny, setIsShiny] = useState(false);

  const toggleShiny = () => {
    setIsShiny(!isShiny);
  };

  return (
    <div className="contenedor_comleto">
      <div className="capa1">
        <header className="header">
          <h1>Pokédex</h1>
          <nav>
            <Link to="/">Inici</Link>
          </nav>
        </header>

        <main className="container">
          {/* Aquí le pasamos el estado a las otras pantallas */}
          <Outlet context={{ isShiny }} />
        </main>

        <div className="controls">
          <button className="btn-up"></button>
          <button className="btn-down"></button>
          <button className="btn-left"></button>
          <button className="btn-rigth"></button>
          
          {/* El botón de la Pokéball central */}
          <button 
            className={`pokeball-btn ${isShiny ? 'active' : ''}`} 
            onClick={toggleShiny}
            title="Modo Shiny"
          >
            <div className="pokeball-center"></div>
          </button>
        </div>
      </div>
    </div>
  );
}