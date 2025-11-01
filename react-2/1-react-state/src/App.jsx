import { useState } from "react";
import { sculptureList } from "./data";

function App() {
  const [index, setIndex] = useState(0); //köşeli paratnez içeriği 1. si değer oynandığı zaman butun companenti değiştirir ikincisi ise değişkeni değiştirmek için gereken fonk çağrısı anlamına gelir useState ise index oynandığı zaman sayfada ilgili yerlerin düzenlemensini sağlar içindeki içerik ise indexin başlangıç değerine karşılık gelir
  const [showMore, setShowMore] = useState(true);
  const sclup = sculptureList[index];

  function handleNextsClick() {
    if (index < sculptureList.length - 1) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function handlePreviousClick() {
    if (index > 0) {
      setIndex(index - 1);
    } else {
      setIndex(sculptureList.length - 1);
    }
  }

  return (
    <>
      <button onClick={handlePreviousClick}>Previous</button>
      <button onClick={handleNextsClick}>Next</button>
      <h2>
        Eser Adı:{sclup.name} Eser Sahibi:{sclup.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <img src={sclup.url} alt={sclup.alt} />
      <p>
        <button onClick={() => setShowMore(!showMore)}>
          {showMore ? "Hide description" : "Show description"}
        </button>
      </p>
      {showMore && <p>{sclup.description}</p>}
    </>
  );
}

export default App;
