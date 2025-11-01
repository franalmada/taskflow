'use client';

import { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
  onUpdateDueDate,
}: {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onUpdateDueDate: (id: string, dueDate: Date | undefined) => void;
}) {
  if (todos.length === 0) {
    return <p className="text-center text-gray-500 py-8">No se encontraron tareas. ¡Agrega una para comenzar!</p>;
  }

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onUpdateDueDate={onUpdateDueDate}
        />
      ))}
    </ul>
  );
}
