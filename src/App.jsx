function App({ name, age, isMan, arr, obj, func1 }) {
  return (
    <div>
      <h2>Компонент 1</h2>
      <p> Name: {name} </p>
      <p> Age: {age}</p>
      <p>Gender: {isMan ? "Male" : "Female"}</p>

      <ul>
        {arr.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <p>Object:{obj.value}</p>
      <p>{func1()}</p>
    </div>
  );
}

export default App;
