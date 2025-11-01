import { useState } from "react";

export default function Form({ onAddItems }) {
  const [name, setName] = useState("");

  function handleForSubmit(e) {
    e.preventDefault();

    const item = {
      id: Date.now(),
      name: name,
      complated: false,
    };

    onAddItems(item);
    setName("");
  }

  return (
    <form
      className="shopping-form border rounded p-3 mb-3"
      onSubmit={handleForSubmit}
    >
      <div className="input-group">
        <input
          type="text"
          id="input_name"
          className="form-control"
          placeholder="Ürün Ekle"
          value={name}
          onChange={(e) => setName(e.target.value)} //onChange ile değişim olduğunda tetiklenen yapı kuruldu
        />
        <button className="btn btn-primary" type="submit">
          <i className="bi bi-plus"></i>
        </button>
      </div>
    </form>
  );
}
