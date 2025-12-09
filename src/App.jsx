import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="text-blue-800 text-7xl">tailwind is active</h1>
    </>
  );
}

export default App;
