import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function Pagenation({
  page,
  totoalPages,
  setSearchParams,
  query,
}) {
  const { theme } = useContext(ThemeContext);
  const buttonColor = theme === "dark" ? "light" : "dark";
  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center">
        <button
          className={`btn btn-outline-${buttonColor}`}
          onClick={() => setSearchParams({ q: query, page: Number(page) - 1 })}
          disabled={page <= 1}
        >
          Prev
        </button>
        <div className="d-flex align-items-center">
          <span className="mx-2">
            Sayfa : {page} / {totoalPages}
          </span>
        </div>
        <button
          className={`btn btn-outline-${buttonColor}`}
          onClick={
            () => setSearchParams({ q: query, page: Number(page) + 1 }) //Number ile içerik sayıya yani int değere döner
          }
          disabled={page > totoalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
