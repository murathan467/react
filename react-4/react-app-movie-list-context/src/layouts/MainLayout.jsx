import { NavLink, Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function MainLayout() {
  const { theme } = useContext(ThemeContext);
  const color = theme === "dark" ? "bg-dark text-white" : "bg-light text-dark";
  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <main className={color}>
        <Outlet />
        {/* burda yazılan outlet ait olan konuma gidildiğinde MainLayout içindeki verilere ek sayfa içerisindeki verilerinde gösterilmesini sağlar */}
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}
