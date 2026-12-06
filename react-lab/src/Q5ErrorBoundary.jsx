import React from "react";

class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.log("Caught:", error.message); }
  render() {
    return this.state.error
      ? <h3 style={{ color: "red" }}>Error: {this.state.error.message}</h3>
      : this.props.children;
  }
}

function Divide({ a, b }) {
  if (b === 0) throw new Error("Division by zero");
  return <p>{a} / {b} = {a / b}</p>;
}

function ArrayIndex({ index }) {
  const arr = [10, 20, 30];
  if (index < 0 || index >= arr.length) throw new Error("Array index out of bound: " + index);
  return <p>arr[{index}] = {arr[index]}</p>;
}

export default function App() {
  return (
    <div>
      <h2>Error Boundaries</h2>
      <ErrorBoundary><Divide a={10} b={0} /></ErrorBoundary>
      <ErrorBoundary><ArrayIndex index={5} /></ErrorBoundary>
    </div>
  );
}
