import Movie from "./movies";
import { movie_list } from "../data";

export default function MovieList() {
  return (
    <div className="container">
      <h2>Movie List</h2>
      {/* filter ise mapten farklı olarak sadece filtersinden geçenleri döndürür */}
      {movie_list.filter((m) => m.is_active).length == 0 ? (
        <div>film bulunamadı</div>
      ) : (
        <div
          className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4"
          id="movies"
        >
          {/* map yapısı for döngüsü gibi davranır yapı aldığı yapı içerisindeki bütün objeleri m değişkenine atar  */}
          {movie_list.map((m, index) => (
            <Movie
              key={index}
              movieObj={m}
              // key={index}
              // image={m.image}
              // title={m.title}
              // descipton={m.descipton}
            />
          ))}
        </div>
      )}
    </div>
  );
}
