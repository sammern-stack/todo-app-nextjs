import { connectDB } from "@/lib/mongodb";
import { ITodo, Todo } from "@/models/Todo";
import TodoInput from "./TodoInput";

export default async function TodosPage() {
  await connectDB();
  const todos = await Todo.find().lean();

  return (
    <div>
      <h1>My Todos</h1>
      <TodoInput />
      <ul>
        {todos.map((todo: ITodo) => (
          <li key={todo._id.toString()}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
