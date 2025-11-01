export default function Buttons({ filterButton, setFilterButton }) {
  return (
    <div className="filter-buttons d-flex  border p-2 mb-3">
      <button
        item-filter="all"
        className={`btn m-1 ${
          filterButton == "all" ? "btn-primary" : "btn-secondary"
        }`}
        onClick={() => setFilterButton("all")}
      >
        All
      </button>
      <button
        item-filter="ınConplated"
        className={`btn m-1 ${
          filterButton == "ınConplated" ? "btn-primary" : "btn-secondary"
        }`}
        onClick={() => setFilterButton("ınConplated")}
      >
        Incomplate
      </button>
      <button
        item-filter="complated"
        className={`btn m-1 ${
          filterButton == "complated" ? "btn-primary" : "btn-secondary"
        }`}
        onClick={() => setFilterButton("complated")}
      >
        Complate
      </button>
    </div>
  );
}
