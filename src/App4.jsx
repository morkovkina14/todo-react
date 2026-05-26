import { useState } from "react";

function App4() {
  const [color, setColor] = useState("red");
  
  const handleClick=()=>{
    setColor(color==="red"? "green":"red")
  };
  
  const style={color:color}

  return (
    <div>
     <button onClick={handleClick}>Сменить цвет</button>
     <p style={style}>Этот текст может быть красным или зеленым</p>
    </div>
  );
}

export default App4;