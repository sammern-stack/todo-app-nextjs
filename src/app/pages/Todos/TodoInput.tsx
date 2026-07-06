"use client";

import { ChangeEvent, useState } from "react";
import { createTodo } from "./actions";

type InputOnChange = ChangeEvent<HTMLInputElement>;

export default function TodoInput() {
  const [todo, setTodo] = useState("");

  const handleEditTodo = (e: InputOnChange) => setTodo(e.target.value);
  const handleAddTodo = async () => {
    await createTodo(todo);
    setTodo("");
  };

  return (
    <div>
      <input
        value={todo}
        onChange={handleEditTodo}
        placeholder="Add a todo..."
      />
      <button onClick={handleAddTodo}>Add</button>
    </div>
  );
}
