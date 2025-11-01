import { useState } from "react"; // 1. useState'i import ediyoruz

// 3. Form gönderildiğinde (butona tıklandığında) çalışacak fonksiyon
export default function SearchForm({
  setSearchQuery,
  localQuery,
  setLocalQuery,
}) {
  // 3. Form gönderildiğinde (butona tıklandığında) çalışacak fonksiyon
  function handleSubmit(e) {
    e.preventDefault();
    setSearchQuery(localQuery);
  }

  return (
    // 4. Forma 'onSubmit' handler'ını ekliyoruz
    <form className="d-flex mb-2 mb-lg-0 ms-auto" onSubmit={handleSubmit}>
      <input
        type="search"
        className="form-control me-1"
        placeholder="Search"
        // 5. Input'un değerini ve değişimini 'localQuery' state'ine bağlıyoruz
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
      />
      <button className="btn btn-outline-light" type="submit">
        <i className="bi bi-search"></i>
      </button>
    </form>
  );
}
