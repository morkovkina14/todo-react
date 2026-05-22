const MyComp = ({ name, age, isMan, arr, obj, func1 }) => {
  return (
    <div>
      <h2>Компонент 3</h2>
      <p>{name} {age} года и {arr[1]} месяцев.</p>
      <p>Мы взяли ему подружку, но это оказался {isMan? "мальчик" : "девочка"}.</p>
      <p>Теперь у него есть {func1()} {Object.values(obj).join()} раскрасса.</p>
      
    </div>
  );
};

export default MyComp;
