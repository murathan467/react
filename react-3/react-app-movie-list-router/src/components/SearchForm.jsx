import { useState } from "react"; // 1. useState'i import ediyoruz
import { useNavigate } from "react-router";

// 3. Form gönderildiğinde (butona tıklandığında) çalışacak fonksiyon
export default function SearchForm({}) {
  const [search, setSearchQuery] = useState("");
  const navigate = useNavigate(); //link yapısı yada navlink yapısı gibi düşün sayfayı yenilemeden compannenti yeniliyor

  function handleSubmit(e) {
    e.preventDefault();
    const query = search.trim();
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setSearchQuery("");
    }
  }

  return (
    // 4. Forma 'onSubmit' handler'ını ekliyoruz
    <form className="d-flex mb-2 mb-lg-0 ms-auto" onSubmit={handleSubmit}>
      <input
        type="search"
        className="form-control me-1"
        placeholder="Search"
        // 5. Input'un değerini ve değişimini 'localQuery' state'ine bağlıyoruz
        value={search}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button className="btn btn-outline-light" type="submit">
        <i className="bi bi-search"></i>
      </button>
    </form>
  );
}
