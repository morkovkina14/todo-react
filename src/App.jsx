import { useState } from "react";

function App() {
  const [count, setCount] = useState(1);

  return (
    <div>
      <h2> state: {count}</h2>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        click1
      </button>
      <button onClick={() => setCount(0)}>click2</button>
    </div>
  );
}

export default App;
