import { useState } from "react";

function App3() {
  const [text, setText] = useState("redev");

  return (
    <div>
      <input value={text} onChange={(e)=>setText(e.target.value)}/>
      <button onClick={() => setText("")}>clear</button>
      <p> state:{text}</p>
    </div>
  );
}

export default App3;
