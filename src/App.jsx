import { useState } from "react";
import { SearchForm } from "./components/SearchForm";
import { searchMovies } from "./services/movieService";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (term) => {
    try {
      setLoading(true);
      setError(null);

      const result = await searchMovies(term);

      setMovies(result);
    } catch (err) {
      setError("Erro ao buscar filmes.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 MovieFinder</h1>

      <SearchForm onSearchSubmit={handleSearch} />

      {loading && (
        <p>🔄 Carregando filmes...</p>
      )}

      {error && (
        <p>❌ {error}</p>
      )}

      {!loading && !error && movies.length > 0 && (
        <p>
          Filmes encontrados: <strong>{movies.length}</strong>
        </p>
      )}

      {!loading && !error && movies.length === 0 && (
        <p>Nenhum filme encontrado.</p>
      )}

      {movies.map((movie) => (
        <div
          key={movie.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "12px",
            marginTop: "10px"
          }}
        >
          <h3>{movie.title}</h3>
          <p>{movie.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;