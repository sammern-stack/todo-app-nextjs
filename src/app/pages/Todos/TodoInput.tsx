"use client";

import { ChangeEvent, useState } from "react";

type InputOnChange = ChangeEvent<HTMLInputElement>;

export default function TodoInput() {
  const [todo, setTodo] = useState("");

  const handleEditTodo = (e: InputOnChange) => setTodo(e.target.value);
  const handleAddTodo = () => console.log(`Todo: ${todo}`);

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
