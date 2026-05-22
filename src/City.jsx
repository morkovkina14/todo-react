const City = ({ city, year, isWomen, arr, obj, func1 }) => {
  return (
    <div>
      <h2>Компонент 4</h2>
      <p>
        {city} в {year} году ипослняется {[...arr].join("")} лет.
      </p>
      <p>
        Герб представляет собой барочный щит {obj.color} цвета, в центре
        которого на серебряном облаке расположена фигура{" "}
        {isWomen ? "Девы Марии" : "Апостола Павла"} в {func1()} одеждах.
      </p>
    </div>
  );
};

export default City;
