import Item from "./Item";
import NoItems from "./NoItems";

export default function ListItems({
  urunler,
  onDeleteItems,
  onUpdateItems,
  filterButton,
}) {
  return (
    <ul className="shopping-list p-0">
      {urunler.length > 0 ? (
        urunler.map((urun, index) => (
          <Item
            urun={urun}
            key={index}
            onDeleteItems={onDeleteItems}
            onUpdateItems={onUpdateItems}
            filterButton={filterButton}
          />
        ))
      ) : (
        <NoItems />
      )}
    </ul>
  );
}
