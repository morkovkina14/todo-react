import { useState } from "react";

function App2() {
  const [state, setState] = useState(true);

  return (
    <div>
      {state && <h1>Hello!</h1>}
      <button onClick={() => setState(state => !state)}>click3</button>
    </div>
  );
}

export default App2;
