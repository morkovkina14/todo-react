import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import MyComp_2 from "./MyComp_2.jsx";
import MyComp from "./MyComp.jsx";
import City from "./City.jsx";
import CD from "./CD.jsx";
import Glaucoma from "./Glaucoma.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App
      name="Ola"
      age={27}
      isMan={false}
      obj={{ value: 14 }}
      arr={[1, 2, 3]}
      func1={() => "Hello!"}
    />

    <MyComp_2
      name="Анжела"
      age={25}
      isMan={true}
      obj={{ month: "январе" }}
      arr={[1, 7, 9, 4]}
      func1={() => 2 + 3}
    />

    <MyComp
      name="Барсику"
      age={4}
      isMan={true}
      obj={{ color: "шоколадного" }}
      arr={[1, 7, 9, 4]}
      func1={() => "друг"}
    />

    <City
      city="Минску"
      year={2026}
      isWomen={true}
      obj={{ color: "голубого" }}
      arr={["9", "5", "9"]}
      func1={() => "красно-синих"}
    />

    <CD
      problem="Сахарный диабет"
      pb="СД"
      number={3}
      level={true}
      obj={{value:"типа" }}
      arr={[1, 2, "Гестационный"]}
      func1={() =>"неэффективного использования"}
    />

    <Glaucoma
      name="Глаукома"
      number={2}
      level={true}
      types={[{ id: 1, text: "Открытоугольная" },
    { id: 2, text: "Закрытоугольная" }]}
      func1={() =>"форма"}
    />
  </StrictMode>,
);
