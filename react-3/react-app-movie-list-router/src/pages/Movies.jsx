import Loading from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Movie from "../components/Movie";
import { useEffect, useState } from "react";
import Pagenation from "../components/Pagenation";
import { useSearchParams } from "react-router";

const apiUrl = "https://api.themoviedb.org/3";
const api_key = "5e7535b96ca9b5b7b78bab8c8e49a8fc";
const language = "tr-TR";

export default function Movies() {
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
          `${apiUrl}/movie/popular?api_key=${api_key}&page=${page}&language=${language}`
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
      <div className="container my-3">
        <div className="card">
          <div className="card-header">
            <h2 className="title h5 mb-0">Movie List</h2>
          </div>
          <div className="card-body">
            {movies.length == 0 ? (
              <div>Film bulunamadı</div>
            ) : (
              <div
                id="movie-list"
                className="row row-cols-2 row-cols-md-4 row-cols-lg-6 g-2"
              >
                {movies.map((m, index) => (
                  <Movie key={index} movieObj={m} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Pagenation
        page={page}
        setSearchParams={setSearchParams}
        query={query}
        totoalPages={totoalPages}
      />
    </>
  );
}
