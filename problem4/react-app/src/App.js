import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("Original Title");
  const [reactUpdates, setReactUpdates] = useState(0);

  const changeReactTitle = () => {
    setTitle("Title changed with React");
    setReactUpdates(reactUpdates + 1);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{title}</h1>
      <p>DOM Updates (React): {reactUpdates}</p>
      <button onClick={changeReactTitle}>Change Title (React)</button>
    </div>
  );
}

export default App;
