const Glaucoma = ({ name, number, level, types, func1 }) => {
  return (
    <div>
      <h2>Компонент 6</h2>
      <p>
        {name} — это группа хронических заболеваний глаз, при которых постоянно
        или периодически {level ? "повышается" : "понижается"} внутриглазное
        давление, что приводит к повреждению зрительного нерва и необратимой
        потере зрения.
        <ul>
          Выделяют {number} основные формы:
          {types.map((item) => (
            <li key={item.id}>
              {item.text} {func1()}
            </li>
          ))}
        </ul>
      </p>
    </div>
  );
};

export default Glaucoma;
