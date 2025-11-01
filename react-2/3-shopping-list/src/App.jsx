import { useState } from "react";
import Header from "./components/header";
import Form from "./components/Form";
import Buttons from "./components/Buttons";
import Clear from "./components/Clear";
import ListItems from "./components/ListItems";

const urunler = [
  { id: 1, name: "yumurta", complated: true },
  { id: 2, name: "Et", complated: false },
  { id: 3, name: "Süt", complated: true },
  { id: 4, name: "Tavuk", complated: true },
];

function App() {
  const [items, setItem] = useState(urunler);
  const [filterButton, setFilterButton] = useState("all");

  function handleAddItem(item) {
    setItem((items) => [...items, item]);
    setFilterButton("all");
  }

  function handleDeleteItem(id) {
    setItem((items) => items.filter((item) => item.id != id)); //burda yapmaya çalıştığımız olay bir id ile fonksşyonu çağırırız ardından items listesi seçilir ve onun içinde bir filtreleme yapılır seçilen tıklanılan id haricindekiler geri döndürülür
  }

  function handleUpdateItem(id) {
    const updateItems = (items) =>
      items.map(
        (item) =>
          item.id == id ? { ...item, complated: !item.complated } : item //...item ile beraber { id: 1, name: "yumurta", complated: true } bu yapı çekilir , complated ile bu yapıdan değişim yapılacak kısım seçilir !item.complated ile olan değerin tersi alınr o obje için
      );
    setItem(updateItems);
  }

  function handleClearAll() {
    setItem([]);
  }

  return (
    <div className="container">
      <Header />
      <Form onAddItems={handleAddItem} />
      {items.length > 0 && (
        <Buttons
          filterButton={filterButton}
          setFilterButton={setFilterButton}
        />
      )}

      {/* onDeleteItemsı bilerekten lsitItemse gönderdik çünkü itemlar onun alt companenti */}
      <ListItems
        urunler={items}
        onDeleteItems={handleDeleteItem}
        onUpdateItems={handleUpdateItem}
        filterButton={filterButton}
      />
      {/* parenttan childa bilgi aktarırken bu yapı kullanılabilir !NOT: ilk yazan ürünler props parametresi ikinci ürünler ise değişken parametresi */}
      {items.length > 0 && <Clear onClear={handleClearAll} />}
    </div>
  );
}

export default App;
