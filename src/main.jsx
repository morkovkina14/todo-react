import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import ParentComponent from "./ParentComponent.jsx";
import ChildComponent from "./ChildComponent";
import SiblingComponent from "./SiblingComponent";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ParentComponent />
    <ChildComponent/>
    <SiblingComponent/>
  </StrictMode>,
);
