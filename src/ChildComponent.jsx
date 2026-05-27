import { useState } from "react";

const ChildComponent = () => {
  const [cart, setCart] = useState([
    { id: 1, title: "Футболка", count: 1 },
    { id: 2, title: "Кепка", count: 2 },
  ]);

  const products = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  };

  const deletePr = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <div>
      <h2>Корзина товаров</h2>
      {cart.map((item) => (
        <p key={item.id}>
          {item.title} (Кол-во: {item.count})
          <button onClick={() => products(item.id)}>+1</button>
          <button onClick={() => deletePr(item.id)}>Удалить</button>
        </p>
      ))}
      <button onClick={() => setCart([])}>Очистить корзину</button>
    </div>
  );
};

export default ChildComponent;
