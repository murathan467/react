import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import MainLayout from "./layouts/MainLayout";

const routes = createBrowserRouter([
  //createBrowserRouter ile beraber rout mantığı tanımlanır path ile hangi alandan erişilecegine element ilede hangi sayfaya gidileceği söylenir
  // { path: "/", element: <Home /> },
  // { path: "/movies", element: <Movies /> },
  // { path: "/movies/1", element: <MovieDetails /> },
  {
    //burda belirlen yapı ile ise elementi tek yerde tanımlanıyor ve ardından childrenları ile beraber yani alt sınıfları pathde çagırılan childin çagırılmasını sağlar
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> }, //index true dedğimiz zaman açılan ana sayfanın o olacağı anlamına gelir = path=""
      { path: "movies", element: <Movies /> },
      { path: "movies/1", element: <MovieDetails /> },
    ],
  },
]);
function App() {
  //RouterProvider ile ise routerın yönlendilemelerinin sayfanın neresinde çalışacağını söyler
  return <RouterProvider router={routes} />;
}

export default App;
