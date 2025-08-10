import React from "react";

function App() {
  const items = ["React", "JavaScript", "CSS"];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>My Skills</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
