"use server";

import { connectDB } from "@/lib/mongodb";
import { Todo } from "@/models/Todo";
import { revalidatePath } from "next/cache";

export async function createTodo(title: string) {
  if (!title.trim()) return;

  await connectDB();
  await Todo.create({ title });

  revalidatePath("/todos"); // tells Next.js: "re-fetch data for this page"
}
