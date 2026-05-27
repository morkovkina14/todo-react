import { useState } from "react";


function ParentComponent() {
  const [user, setUser] = useState({
    name:"Иван",
    age: 25,
    isActive:"да",
  });

  return (
    <div>
      <h2>Профиль пользователя</h2>
      <p>Имя: {user.name}</p>
      <p>Возраст: {user.age}</p>
      <p>Активен: {user.isActive}</p>
      <button onClick={()=>setUser((user)=>({...user, name:user.name==="Иван"? "Оля": "Иван"}))}>Сменить имя</button>
      <button onClick={()=>setUser((user)=>({...user, age:user.age+1}))}>Увеличить возраст</button>
      <button onClick={()=>setUser((user)=>({...user, isActive:user.isActive==="да"? "нет": "да"}))}>Переключить активность</button>
    </div>
  );
}

export default ParentComponent;
