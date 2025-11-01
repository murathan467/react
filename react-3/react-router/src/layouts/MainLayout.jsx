import { NavLink, Outlet } from "react-router";
export default function MainLayout() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        {/* navLink ile link arasındaki fark navLinkte tıklanılan a nın classına active eklenir ve evet nav veyahut nav link site üzerinde a olarak gözükür bunun haricinde link companentini kullandığımızda diğer sayfaya sayfa yenilenmeden geçilir*/}
        <NavLink to="/movies" end>
          Movies
        </NavLink>
        {/* to dan sonra end eklenildiği zaman active classı sadece tıklanılana verir yani sadece başına değil sonunada bakar ve bunun sonucunda ikisinin başlangıcı aynı olsada ikisinede ayrı ayrı bakılır  */}
        <NavLink to="/movies/1" end>
          MovieDetails
        </NavLink>
      </nav>
      <main>
        <Outlet />
        {/* burda yazılan outlet ait olan konuma gidildiğinde MainLayout içindeki verilere ek sayfa içerisindeki verilerinde gösterilmesini sağlar */}
      </main>
    </>
  );
}
