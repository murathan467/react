import { useState } from "react";
import { sculptureList } from "./data";

let index = 0;

function App() {
  function updateDom() {
    const sclup = sculptureList[index];
    const eserAdı = document.querySelector(".eserAdı");
    const eserYazarı = document.querySelector(".eserYazarı");
    const eserFotoğrafı = document.querySelector(".eserFotoğrafı");
    const eserAçıkalaması = document.querySelector(".eserAçıkalaması");

    eserAdı.textContent = sclup.name;
    eserYazarı.textContent = sclup.artist;
    eserAçıkalaması.textContent = sclup.description;
    eserFotoğrafı.src = sclup.url;
    eserFotoğrafı.alt = sclup.alt;
  }

  function handleNextsClick() {
    index = index + 1;
    updateDom();
  }

  function handlePreviousClick() {
    index = index - 1;
    updateDom();
  }

  return (
    <>
      <button onClick={handlePreviousClick}>Previous</button>
      <button onClick={handleNextsClick}>Next</button>
      <h2 className="eserAdı"></h2>
      <h3 className="eserYazarı"></h3>
      <img className="eserFotoğrafı" src="" alt="" />
      <p className="eserAçıkalaması"></p>
    </>
  );
}
export default App;
