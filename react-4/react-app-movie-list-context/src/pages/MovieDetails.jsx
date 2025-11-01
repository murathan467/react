import { useParams } from "react-router";
import Loading from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useContext, useEffect, useState } from "react";
import SimilarMovies from "./SimilarMovies";
import { ThemeContext } from "../contexts/ThemeContext";
import Actors from "../components/Actors";
import { UserContext } from "../contexts/UserContext";

const apiUrl = "https://api.themoviedb.org/3";
const api_key = "5e7535b96ca9b5b7b78bab8c8e49a8fc";
const language = "tr-TR";

export default function MovieDetails() {
  const { id } = useParams(); //useParams ile app içerisinde gelen slaştan sonraki değer dinamik olur ve bunu ookuyup değiştirmeye yarar
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { theme } = useContext(ThemeContext);
  const textColor = theme === "dark" ? "light" : "dark";
  const { watchList, addToWatchList, removeFromWatchList } =
    useContext(UserContext);

  const isAdded = watchList?.find((i) => i.id == movie?.id); //soru işaretleri konulamasının sebebi useStatede movie değeri değer gelene kadar null döndürmesi değer geldiginde kompanant yüklenmesi gerek fakat uygulama ilk açıldığında apiden değer gelene kadar bize null değer gelmeye devam edecek ? ile değer gedliği zaman sayfa yüklenilecek şekilde düzenlenir

  useEffect(() => {
    async function getMovie() {
      try {
        const response = await fetch(
          `${apiUrl}/movie/${id}?api_key=${api_key}&language=${language}&append_to_response=credits`
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Network error");
        }

        setMovie(data);
        setError("");
      } catch (error) {
        setError(error.message);
      }

      setLoading(false);
      window.scrollTo(0, 0);
    }

    getMovie();
  }, [id]);

  if (loading) {
    return <Loading />;
  }
  if (error) {
    return <ErrorMessage message={error} />;
  }
  return (
    <>
      <div
        className="text-white position-relative"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`,
          minHeight: "100vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="img-overlay">
          <div className="container">
            <div className="row d-flex align-items-center justify-content-center min-vh-100">
              <div className="col-md-3 d-none d-lg-block">
                <img
                  src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                  alt={movie.alt}
                  className="img-fluid rounded shadow img-thumbnail"
                />
              </div>
              <div className="col-md-9">
                <h1 className="display-4">{movie.title}</h1>
                <p>
                  {movie.release_date}
                  <i className="bi bi-dot text-white"></i>
                  <span>
                    {movie.genres.map((genre) => genre.name).join(",")}
                  </span>
                  <i className="bi bi-dot text-white"></i>
                  <span>{movie.runtime} min</span>
                </p>
                <p>
                  <span className="badge bg-warning fs-6">
                    {Math.round(movie.vote_average * 10)}%
                  </span>
                  {isAdded ? (
                    <span className="badge bg-danger ms-1 fs-6 pointer">
                      <i
                        className="bi bi-heart-fill"
                        onClick={() => removeFromWatchList(movie)}
                      ></i>
                    </span>
                  ) : (
                    <span className="badge bg-danger ms-1 fs-6 pointer">
                      <i
                        className="bi bi-heart"
                        onClick={() => addToWatchList(movie)}
                      ></i>
                    </span>
                  )}
                </p>
                {movie.overview && (
                  <p>
                    <strong>Overview : </strong>
                    {movie.overview}
                  </p>
                )}
                <div className="d-flex justify-content-between">
                  <p className="d-flex flex-column text-center">
                    <span>Countiries</span>{" "}
                    <span>{movie.production_countries[0]?.name}</span>
                  </p>
                  <p className="d-flex flex-column text-center">
                    <span>rodoction</span>{" "}
                    <span>{movie.production_companies[0]?.name}</span>
                  </p>
                  <p className="d-flex flex-column text-center">
                    <span>Crew</span>
                    <span>{movie.credits.crew[0]?.name}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Actors actors={movie.credits.cast} />
      <SimilarMovies movieId={id} />
    </>
  );
}
