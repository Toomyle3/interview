import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
  category?: string;
};

export const TodoList = () => {
  // Category list
  const categories: string[] = ["Health", "Work", "Mental Health", "Others"];
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Learn React basics", completed: false },
    { id: 2, text: "Understand TypeScript types", completed: false },
  ]);
  const [input, setInput] = useState("");

  // update user's category
  const handleUpdateUserCategory = (value: string, id: number) => {
    const newTodoList = todos?.map((todo: Todo) => {
      return todo?.id === id
        ? {
            ...todo,
            category: value,
          }
        : { ...todo };
    });

    setTodos(newTodoList);
  };

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos((ts) => [
      ...ts,
      { id: Date.now(), text: input, completed: false, category: "Others" },
    ]);

    setInput("");
  };

  const toggleTodo = (id: number) =>
    setTodos((ts) =>
      ts.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );

  const deleteTodo = (id: number) =>
    setTodos((ts) => ts.filter((todo) => todo.id !== id));

  return (
    <div style={styles.container}>
      <h2>Todo List</h2>
      <div style={styles.inputRow}>
        <input
          value={input}
          placeholder="Add a todo..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul style={styles.list}>
        {todos.map((t) => (
          <li
            key={t.id}
            style={{
              textDecoration: t.completed ? "line-through" : "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "4px 0",
            }}
          >
            <select
              value={t?.category}
              onChange={(e) => handleUpdateUserCategory(e.target.value, t?.id)}
            >
              {categories?.map((type, index) => {
                return <option key={index}>{type}</option>;
              })}
            </select>
            <span onClick={() => toggleTodo(t.id)}>{t.text}</span>
            <button onClick={() => deleteTodo(t.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: { padding: "1em", maxWidth: "400px" },
  inputRow: { display: "flex", gap: "8px", marginBottom: "1em" },
  list: { listStyle: "none", padding: 0 },
};
