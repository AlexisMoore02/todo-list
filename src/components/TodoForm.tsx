import { useState, FormEvent } from "react";

type Props = {
  onAdd: (text: string) => void;
};

const TodoForm = ({ onAdd }: Props) => {
  const [text, setText] = useState<string>("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: 8, alignItems: "center" }}
    >
      <div className="input-wrapper">
        <input
          aria-label="Новая задача"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Что нужно сделать?"
        />
        <button type="submit" className="btn-primary">
          Добавить
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
