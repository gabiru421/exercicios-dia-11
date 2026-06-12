const API_URL = "https://ghibliapi.vercel.app/films";

export async function searchMovies(query) {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Erro ao buscar filmes.");
  }

  const movies = await response.json();

  return movies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
}