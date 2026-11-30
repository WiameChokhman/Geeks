
import { useState } from "react";
import Quote from "./components/Quote";
import quotes from "./data/QuotesDatabase";
import "./App.css";

function App() {
  // Citation actuelle
  const [currentIndex, setCurrentIndex] = useState(
    Math.floor(Math.random() * quotes.length)
  );

  // Couleur commune
  const [color, setColor] = useState("#555875");

  // Générer une couleur aléatoire
  const generateColor = () => {
    return "#" + Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");
  };

  // Générer une nouvelle citation et une nouvelle couleur
  const generateNewQuote = () => {
    let newIndex;

    do {
      newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === currentIndex && quotes.length > 1);

    setCurrentIndex(newIndex);

    const newColor = generateColor();
    setColor(newColor);
  };

  return (
    <div
      className="app"
      style={{ backgroundColor: color }}
    >
      <Quote
        quote={quotes[currentIndex].quote}
        author={quotes[currentIndex].author}
        color={color}
        onNewQuote={generateNewQuote}
      />
    </div>
  );
}

export default App;
