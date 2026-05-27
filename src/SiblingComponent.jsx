import { useState } from "react";

const SiblingComponent = () => {
  const [tasks, setTasks] = useState(["Купить хлеб", "Погулять с собакой"]);

  return (
    <div>
      <h2>Список задач</h2>
      <ul>
        {tasks.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <button
        onClick={() =>
          setTasks((prevTasks) => [...prevTasks, "Разобрать React"])
        }
      >
        Добавить задачу
      </button>
      <button
        onClick={() =>
          setTasks((prevTasks) =>
            prevTasks.filter((item, index) => index !== prevTasks.length - 1),
          )
        }
      >
        Удалить последнюю задачу
      </button>
    </div>
  );
};

export default SiblingComponent;
