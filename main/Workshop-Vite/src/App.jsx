import { useState } from "react";
import "./styles.css";

export default function App() {
  const [items, setItems] = useState([1, 2]);

  const add = () => {
    setItems([...items, items.length + 1]);
  };

  const remove = () => {
    if (items.length > 0) {
      setItems(items.slice(0, -1));
    }
  };

  return (
    <div>
      <h1>Hello!</h1>
      <p>How are thou</p>

      <ul>
        {items.map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>

      <button onClick={add}>More!</button>
      <button onClick={remove}>Less!</button>
    </div>
  );
}