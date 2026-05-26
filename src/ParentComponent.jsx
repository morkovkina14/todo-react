import { useState } from "react";
import ChildComponent from "./ChildComponent";
import SiblingComponent from "./SiblingComponent";

function ParentComponent() {
  const [counter, setCount] = useState(0);

  return (
    <div>
      <p>state: {counter}</p>
      <button onClick={() => setCount((counter) => counter + 1)}>
        Увеличить
      </button>
      <button onClick={() => setCount(0)}>Сбросить</button>
      <button onClick={() => setCount(Math.round(Math.random() * 9) + 1)}>
        Случайное значение
      </button>
      <button
        onClick={() => setCount((counter) => (counter > 0 ? counter - 1 : 0))}
      >
        Уменьшить
      </button>
      <ChildComponent name="Ola" childCounter={counter} />
      <SiblingComponent />
    </div>
  );
}

export default ParentComponent;
