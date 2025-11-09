import { useState, ChangeEvent, FormEvent } from "react";
import { Todo } from "../types/todo";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { ImCancelCircle } from "react-icons/im";
import { FaRegCheckCircle } from "react-icons/fa";

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
};

const TodoItem = ({ todo, onToggle, onDelete, onEdit }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState<string>(todo.text);

  const handleSave = (e?: FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = editText.trim();
    if (!trimmed) return;
    if (trimmed !== todo.text) onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  return (
    <div className={isEditing ? "todo-row active" : "todo-row"}>
      <div className="round">
        <input
          type="checkbox"
          id={`checkbox${todo.id}`}
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Отметить ${todo.text}`}
        />
        <label htmlFor={`checkbox${todo.id}`}></label>
      </div>

      {isEditing ? (
        <form
          onSubmit={handleSave}
          style={{ display: "flex", alignItems: "center" }}
          className="catalin"
        >
          <input
            value={editText}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setEditText(e.target.value)
            }
            autoFocus
          />
          <button
            type="submit"
            className="btn-danger"
            style={{ color: "#1fc22dff" }}
          >
            <FaRegCheckCircle />
          </button>
          <button
            type="button"
            className="btn-danger"
            style={{ color: "#e05454" }}
            onClick={() => {
              setIsEditing(false);
              setEditText(todo.text);
            }}
          >
            <ImCancelCircle />
          </button>
        </form>
      ) : (
        <>
          <div style={{ flex: 1 }}>
            <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
              {todo.text}
            </span>
          </div>

          <div style={{ display: "flex" }}>
            <button
              className="btn-danger"
              style={{ color: "#f8fc17ff" }}
              onClick={() => setIsEditing(true)}
            >
              <AiOutlineEdit />
            </button>
            <button
              className="btn-danger"
              style={{ color: "#e05454" }}
              onClick={() => onDelete(todo.id)}
            >
              <AiOutlineDelete />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;
