import "./App.css";
import ToDoComponent from "./components/ToDoComponent";
import { TodosCon } from "./context";
import { useState } from "react";
function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("Tasks");
    return saved ? JSON.parse(saved) : [];
  });
  return (
    <div
      className="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        direction: "rtl",
      }}
    >
      <TodosCon.Provider value={{todos , setTodos}}>
        <ToDoComponent />
      </TodosCon.Provider>
    </div>
  );
}

export default App;
