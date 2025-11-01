import Loading from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import MovieList from "../components/MovieList";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Pagenation from "../components/Pagenation";

const apiUrl = "https://api.themoviedb.org/3";
const api_key = "5e7535b96ca9b5b7b78bab8c8e49a8fc";
const language = "tr-TR";

export default function SearchResult() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams(); //arama kısmındaki parametrelerin karşılıklarını almamızı sağlayan parametre
  const [totoalPages, setTotalPages] = useState(0);

  const query = searchParams.get("q");
  const page = searchParams.get("page") || 1;

  useEffect(() => {
    async function getMovies() {
      setLoading(true);

      try {
        const response = await fetch(
          `${apiUrl}/search/movie?api_key=${api_key}&query=${query}&page=${page}&language=${language}`
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Network error");
        }

        if (data.results) {
          setMovies(data.results);
          setTotalPages(data.total_pages);
        }
        setError("");
      } catch (error) {
        setError(error.message);
      }

      setLoading(false);
    }

    getMovies();
  }, [searchParams]);

  if (loading) {
    return <Loading />;
  }
  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <>
      <MovieList movies={movies} title={`Arama Sonuçları : ${query}`} />
      <Pagenation
        page={page}
        setSearchParams={setSearchParams}
        query={query}
        totoalPages={totoalPages}
      />
    </>
  );
}
