import React from "react";
import { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

type Filter = "all" | "active" | "completed";

type Props = {
  todos: Todo[];
  filter: Filter;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
};

const TodoList = ({ todos, filter, onToggle, onDelete, onEdit }: Props) => {
  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  if (filtered.length === 0) return <div className="card small">Задач нет</div>;

  return (
    <div className="card">
      {filtered.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TodoList;
