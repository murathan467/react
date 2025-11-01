import { NavLink, Outlet } from "react-router";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <main>
        <Outlet />
        {/* burda yazılan outlet ait olan konuma gidildiğinde MainLayout içindeki verilere ek sayfa içerisindeki verilerinde gösterilmesini sağlar */}
      </main>
    </>
  );
}
