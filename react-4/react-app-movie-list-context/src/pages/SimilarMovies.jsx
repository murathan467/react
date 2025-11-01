import Loading from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";

const apiUrl = "https://api.themoviedb.org/3";
const api_key = "5e7535b96ca9b5b7b78bab8c8e49a8fc";
const page = 1;
const language = "tr-TR";

export default function SimilarMovies({ movieId }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    async function getMovies() {
      setLoading(true);

      try {
        const response = await fetch(
          `${apiUrl}/movie/${movieId}/similar?api_key=${api_key}&page=${page}&language=${language}`
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Network error");
        }

        if (data.results) {
          setMovies(data.results);
        }
        setError("");
      } catch (error) {
        setError(error.message);
      }

      setLoading(false);
    }

    getMovies();
  }, [movieId]);

  if (loading) {
    return <Loading />;
  }
  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <>
      <MovieList movies={movies} title="Benzer Filmler" />
    </>
  );
}
