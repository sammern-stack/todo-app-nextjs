// src/models/Todo.ts
import { Schema, models, model } from "mongoose";

export interface ITodo {
  _id: string;
  title: string;
  completed: boolean;
}

const TodoSchema = new Schema<ITodo>(
  {
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export const Todo = models.Todo || model<ITodo>("Todo", TodoSchema);
