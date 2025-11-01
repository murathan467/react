import WatchListMovie from "./WatchListMovie";

export default function WatchList({ movies, title, removeFromWatchList }) {
  return (
    <>
      {
        <div className="container py-3">
          <h1 className="h4 mb-3">{title}</h1>
          {movies.length == 0 ? (
            <div>Film bulunamadı</div>
          ) : (
            <div
              id="movie-list"
              className="row row-cols-2 row-cols-md-5 row-cols-lg-6 g-1 g-lg-2"
            >
              {movies.map((m, index) => (
                <WatchListMovie
                  key={index}
                  movieObj={m}
                  removeFromWatchList={removeFromWatchList}
                />
              ))}
            </div>
          )}
        </div>
      }
    </>
  );
}
