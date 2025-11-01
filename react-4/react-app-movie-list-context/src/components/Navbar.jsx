import { Link, NavLink } from "react-router";
import Logo from "./Logo";
import SearchForm from "./SearchForm";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import ThemeSelector from "./ThemeSelector";
import { UserContext } from "../contexts/UserContext";
export default function Header() {
  const { theme } = useContext(ThemeContext); //bu yapı sayesinde context içeriisinde bulunan createContext ile oluşturulan yapıya erişilebilir
  const { watchList, removeFromWatchList } = useContext(UserContext);

  return (
    <div id="header">
      <nav
        className={`navbar navbar-expand-lg bg-${theme} border-bottom border-body`}
        data-bs-theme={theme}
      >
        <div className="container">
          <Logo />
          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" aria-current="page" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" aria-current="page" to="/movies">
                  Movies
                </NavLink>
              </li>
            </ul>
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link" aria-current="page" to="/login">
                  Login
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  aria-current="page"
                  to="/register"
                >
                  Register
                </NavLink>
              </li>
            </ul>

            <SearchForm />
            <ThemeSelector />
            <Link
              to={"/watchlist"}
              className={`btn btn-${theme} border position-relative mx-1`}
            >
              <i className="bi bi-heart-fill"></i>
              <span className="position-absolute top-0 start-100 translate-middle bg-danger badge rounded-pill">
                {watchList.length}
              </span>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
