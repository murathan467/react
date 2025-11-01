import { useParams } from "react-router";
import Loading from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useEffect, useState } from "react";
import SimilarMovies from "./SimilarMovies";

const apiUrl = "https://api.themoviedb.org/3";
const api_key = "5e7535b96ca9b5b7b78bab8c8e49a8fc";
const language = "tr-TR";

export default function MovieDetails() {
  const { id } = useParams(); //useParams ile app içerisinde gelen slaştan sonraki değer dinamik olur ve bunu ookuyup değiştirmeye yarar
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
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
                  <span className="badge bg-warning">
                    {Math.round(movie.vote_average * 10)}%
                  </span>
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
                    <span>{movie.production_countries[0].name}</span>
                  </p>
                  <p className="d-flex flex-column text-center">
                    <span>rodoction</span>{" "}
                    <span>{movie.production_companies[0].name}</span>
                  </p>
                  <p className="d-flex flex-column text-center">
                    <span>Crew</span>
                    <span>{movie.credits.crew[0].name}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container my-3">
        <div className="card ">
          <div className="card-header">
            {" "}
            <h1 className="card-title">Movie Actors</h1>
          </div>
          <div className="card-body">
            <div className="row">
              {movie.credits.cast.slice(0, 12).map((actor) => (
                <div className="col-md-2 g-2" key={actor.id}>
                  <div className="card">
                    <div className="card-header">
                      <img
                        src={
                          "https://image.tmdb.org/t/p/original/" +
                          actor.profile_path
                        }
                        alt={actor.name}
                        className="img-fluid card-img-top"
                      />
                    </div>
                    <div className="card-body">
                      <p className="text-center">{actor.name}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <SimilarMovies movieId={id} />
    </>
  );
}
