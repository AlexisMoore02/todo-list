import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { Todo } from "./types/todo";
import { useLocalStorage } from "./hooks/useLocalStorage";

type Filter = "all" | "active" | "completed";

const STORAGE_KEY = "todo:items:v1";

const App = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>(STORAGE_KEY, []);
  const [filter, setFilter] = React.useState<Filter>("all");

  const handleAdd = (text: string) => {
    const newTodo: Todo = { id: crypto.randomUUID(), text, completed: false };
    setTodos((prev) => [...prev, newTodo]);
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleEdit = (id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="container">
      <h1>Список задач</h1>

      <section style={{ marginBottom: 12 }}>
        <TodoForm onAdd={handleAdd} />
      </section>

      <section style={{ marginBottom: 12 }}>
        <div className="card header">
          <div className="controls">
            <button
              className={`filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              Все
            </button>
            <button
              className={`filter-btn ${filter === "active" ? "active" : ""}`}
              onClick={() => setFilter("active")}
            >
              Активные
            </button>
            <button
              className={`filter-btn ${filter === "completed" ? "active" : ""}`}
              onClick={() => setFilter("completed")}
            >
              Выполненные
            </button>
          </div>

          <div className="small">Осталось: {activeCount}</div>
        </div>
      </section>

      <section>
        <TodoList
          todos={todos}
          filter={filter}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </section>
    </div>
  );
};

export default App;
