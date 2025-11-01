import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Main from "./components/Main";

import Logo from "./components/Logo";
import SearchForm from "./components/SearchForm";
import WatchListButton from "./components/WatchListButton";

import MovieList from "./components/MovieList";
import WatchList from "./components/WatchList";
import Loading from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import MovieDetails from "./components/MovieDetails";

const api_key = "5e7535b96ca9b5b7b78bab8c8e49a8fc";
const query = "batman";
const page = 2;
const language = "tr-TR";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watchListMovies, setWatchListMovies] = useState([]);
  const [isWatchListOpen, setIsWatchListOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState(query);
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [selectedMovie, setSelectedMovie] = useState(null);

  //lifecycle
  //mounting = ilk render edilme anı
  //re-render = state değişimi ile yeniden render edilme anı
  //unmount = companentin domdan kaldırıldığı senaryo

  useEffect(() => {
    async function getMovies() {
      setLoading(true);

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&query=${searchQuery}&page=${page}&language=${language}`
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
    // fetch(
    //   `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&query=${query}&page=${page}&language=${language}`
    // )
    //   .then((response) => response.json())
    //   .then((data) => {
    //     setMovies(data.results);
    //   });

    getMovies();
  }, [searchQuery]);
  //useEffect sayesinde apiden sürekli çağrı alınmasının önüne geçer sayfaya sürekli api bilgileri yüklenip sayfa yorulmaması için yapılan bir yapıdır arrow function ile çağırılır {} içerisine 1 kere sayfa açılınca çağrılacak yapı çağırılır [] nın içine ise bağımlılık(depency) ler yazılır yani hangi durumlarda tekrar bu api çağrısı render edilsin

  function handleAddToWatchList(movie) {
    const isAddedToList = watchListMovies.map((i) => i.id).includes(movie.id);

    if (!isAddedToList) {
      setWatchListMovies((movies) => [...movies, movie]);
    }
  }

  function handleRemoveFromWatchList(movie) {
    setWatchListMovies((movies) => movies.filter((i) => i.id !== movie.id));
  }

  function handleSelectedMovie(movie) {
    setSelectedMovie(movie);
    window.scrollTo(0, 0); //window.scrollTo yapısı sayesinde fonksiyon çalıştığı zaman sayfanın 0a 0 konumuna gidilir
  }

  return (
    <>
      <Header>
        <Logo />
        <SearchForm
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          localQuery={localQuery}
          setLocalQuery={setLocalQuery}
        />
        <WatchListButton
          movies={watchListMovies}
          onSetIsWatchListOpen={setIsWatchListOpen}
        />
      </Header>

      <Main>
        {selectedMovie && (
          <MovieDetails
            movieObj={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}
        <WatchList
          movies={watchListMovies}
          isWatchListOpen={isWatchListOpen}
          onRemoveFromWatchList={handleRemoveFromWatchList}
        />
        {loading && <Loading />}
        {!loading && !error && (
          <MovieList
            movies={movies}
            onAddToList={handleAddToWatchList}
            onsetSelectedMovie={handleSelectedMovie}
          />
        )}
        {error && <ErrorMessage message={error} />}
      </Main>
      <Footer />
    </>
  );
}
