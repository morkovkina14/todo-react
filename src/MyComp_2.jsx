const MyComp_2 = ({ name, age, isMan, arr, obj, func1 }) => {
  return (
    <div>
        <h2>Компонент 2</h2>
      <p>
        {name} родилась в {Object.entries(obj).find(([key]) => key === "month")?.[1]}, ей
        исполнилось {age} лет.
      </p>
      <p>Graf isMan: {isMan ? "true" : "false"}. </p>
      <p>Ему {func1()} лет.</p>
      <p>{[...arr].sort((a, b) => a - b).join(", ")}</p>
    </div>
  );
};

export default MyComp_2;
