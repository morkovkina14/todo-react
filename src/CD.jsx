const CD = ({ problem, pb, number, level, arr, obj, func1 }) => {
  return (
    <div>
      <h2>Компонент 5</h2>
      <p>
        {problem} ({pb})— это хроническое заболевание, при котором нарушается
        обмен веществ, и уровень глюкозы (сахара) в крови постоянно {level? "повышается": "снижается"}
        из-за нехватки инсулина или его {func1()}.
      </p>
      <ul>
        Выделяют {number} основные формы:
        <li>{problem} {arr[0]} {obj.value}</li>
        <li>{problem} {arr[1]} {obj.value}</li>
        <li>{arr[2]} {problem.toLowerCase()}</li>
      </ul>
    </div>
  );
};

export default CD;
