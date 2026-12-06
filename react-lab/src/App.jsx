import React, { useState } from "react";
import Q4 from "./Q4City";
import Q5 from "./Q5ErrorBoundary";
import Q6 from "./Q6Age";

export default function App() {
  const [q, setQ] = useState("Q4");
  const pages = { Q4: <Q4 />, Q5: <Q5 />, Q6: <Q6 /> };
  return (
    <div style={{ fontFamily: "Arial", margin: 20 }}>
      {Object.keys(pages).map(k => (
        <button key={k} onClick={() => setQ(k)} style={{ marginRight: 8 }}>{k}</button>
      ))}
      <hr />
      <div key={q}>{pages[q]}</div>
    </div>
  );
}
