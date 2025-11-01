import { useEffect, useState } from "react";
import Loading from "./Loader";

const api_key = "5e7535b96ca9b5b7b78bab8c8e49a8fc";
const language = "tr-TR";

export default function MovieDetails({ movieObj, onClose }) {
  const [loadedMovie, setLoadedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getMovieDetails() {
      setLoading(true);
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movieObj.id}?api_key=${api_key}&language=${language}&append_to_response=credits`
        );
        const data = await response.json();
        if (data) {
          console.log(data);
          setLoadedMovie(data);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    }

    getMovieDetails();
  }, [movieObj]);
  return (
    <div className="my-3 container">
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h2 className="title h5 mb-0">Movie Details</h2>
          <button className="btn btn-danger" onClick={() => onClose()}>
            Kapat
          </button>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-3">
              <img
                src={
                  "https://image.tmdb.org/t/p/original/" + movieObj.poster_path
                }
                alt=""
                className="img-fluid"
              />
            </div>
            <div className="col-md-9">
              <h3>{movieObj.title}</h3>
              <p>{movieObj.overview}</p>
              <p>Realase Date: {movieObj.release_date}</p>
              <p>Rating : {movieObj.vote_average}</p>
              {loading && <Loading />}
              {loadedMovie && (
                <>
                  <p>Time : {loadedMovie.runtime}</p>
                  <p>Countiries : {loadedMovie.production_countries[0].name}</p>
                  <p>Prodoction : {loadedMovie.production_companies[0].name}</p>
                  <p>Crew : {loadedMovie.credits.crew[0].name}</p>
                  <p>Generes :</p>
                  <ul className="list-unstyled d-flex flex-wrap ">
                    {loadedMovie.genres.map((genre) => (
                      <li key={genre.id} className="badge bg-primary me-1 mb-2">
                        {genre.name}
                      </li>
                    ))}
                  </ul>
                  <p>Casts :</p>
                  <div className="card card-body">
                    <div className="row">
                      {loadedMovie.credits.cast.slice(0, 12).map((actor) => (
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
