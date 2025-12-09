import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "../pages/HomePage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" Component={HomePage} />
      <Route path="/home" Component={HomePage} />
    </Routes>
  );
}

export default App;
