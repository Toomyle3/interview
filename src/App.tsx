import "./styles.css";
import { TodoList } from "./components/TodoList";
import Category from "./components/Category";

function App() {
  return (
    <div className="app-container">
      <h1>Interview App</h1>
      <p>A minimal React app for exploring tasks, state, and logic</p>
      <Category />
      <TodoList />
    </div>
  );
}

export default App;
