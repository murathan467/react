export default function Item({
  urun,
  onDeleteItems,
  onUpdateItems,
  filterButton,
}) {
  if (filterButton == "ınConplated" && urun.complated) {
    return null;
  }
  if (filterButton == "complated" && !urun.complated) {
    return null;
  }
  return (
    <li className="border rounded p-2 mb-1 d-flex">
      <input
        type="checkbox"
        className="form-check-input"
        checked={urun.complated}
        onChange={() => onUpdateItems(urun.id)}
      />
      <div
        className="item-name"
        style={
          urun.complated
            ? { textDecoration: "line-through", color: "#999" }
            : {}
        }
      >
        {urun.name}
      </div>
      <i
        className="fs-3 bi bi-x text-danger delete-icon"
        onClick={() => onDeleteItems(urun.id)} //bu kısımda arrow function kullanma sebebimiz function içinde parametre var ve arrow function kullılmaz ise sayfa açıldığında bu işlem gerçekleştirilir
      ></i>
    </li>
  );
}
