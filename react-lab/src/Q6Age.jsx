import React, { useState, useEffect } from "react";

function Age({ age }) {
  const [value, setValue] = useState(age);
  const [input, setInput] = useState("");

  useEffect(() => { document.title = "Age: " + value; }, [value]);

  return (
    <div>
      <h1>Age: {value}</h1>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Enter age" />
      <button onClick={() => setValue(input)}>Update Age</button>
    </div>
  );
}

export default function App() {
  return <Age age={20} />;
}
