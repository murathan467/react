import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function App() {
  return (
    <>
      <Headers />
      <MovieList />
    </>
  );
}

function Headers() {
  return (
    <div id="header">
      <h2>Header</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Saepe
        necessitatibus voluptate iusto mollitia non amet modi consequuntur fugit
        vel, laborum dolorem repellat deleniti inventore praesentium libero fuga
        quibusdam ea velit?
      </p>
    </div>
  );
}

function MovieList() {
  const movie_list = [
    {
      image: "1.jpg",
      baslik: "Kaptan Amerika",
      yorum: "Çok Güzel Film",
    },
    {
      image: "2.jpg",
      baslik: "Araba Hırsızları",
      yorum: "Çok Güzel Film",
    },
    {
      image: "3.jpg",
      baslik: "Kaptan Amerika",
      yorum: "Çok Güzel Film",
    },
  ];

  return (
    <>
      <h2>Movie List</h2>
      <div id="movies">
        <Movie
          image={movie_list[0].image}
          title={movie_list[0].baslik}
          descipton={movie_list[0].yorum}
        />
        <Movie
          image={movie_list[1].image}
          title={movie_list[1].baslik}
          descipton={movie_list[1].yorum}
        />
        <Movie
          image={movie_list[2].image}
          title={movie_list[2].baslik}
          descipton={movie_list[2].yorum}
        />
      </div>
    </>
    // bış parantez açıp kapatma fragment olarak adlandırılır bu sayede yapı düzen içinde olur fakat html tarafında bir ekleme olmaz
  );
}

function Movie({ image, title, descipton }) {
  //istersen bu şekilde ayrı ayrı istersen aşağıdaki gibi obje içerisinde yazabilirsin
  // const imageUrl = "1.jpg";
  // const baslik = "Kaptan Amerika";
  // const yorum = "Çok Güzel Film";

  return (
    <div className="movie">
      {/* class = değil classname kullanılıyor artık */}
      <img src={"/img/" + image} alt="" />
      <h3>{title}</h3>
      <p>{descipton}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
