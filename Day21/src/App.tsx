import Counter from "./components/Counter";
import { lazy } from "react";

const TodoApp = lazy(() => import("./components/TodoApp"));
function App() {

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚀 Day 21</h1>

      <Counter />
      <hr />

      <TodoApp />
    </div>
  );
}

export default App;