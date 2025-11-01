'use client';

import { useState, useRef, useEffect } from 'react';
import { Todo } from "@/types/todo";
import { Button } from "@/components/ui/Button";
import { Input } from '@/components/ui/Input';

export function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
  onUpdateDueDate,
}: {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onUpdateDueDate: (id: string, dueDate: Date | undefined) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef<HTMLInputElement>(null);

  const [isEditingDate, setIsEditingDate] = useState(false);
  const [dueDate, setDueDate] = useState(
    todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : ''
  );

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  // Focus al editar texto
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleEdit = () => {
    if (editText.trim() !== '') {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleBlur = () => {
    handleEdit();
  };

  const handleDateSave = () => {
    if (dueDate) {
      onUpdateDueDate(todo.id, new Date(dueDate));
    } else {
      onUpdateDueDate(todo.id, undefined);
    }
    setIsEditingDate(false);
  };

  return (
    <li className={`flex justify-between items-start bg-white dark:bg-gray-600 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-all ${isOverdue ? 'bg-red-50 border border-red-200' : ''}`}>
      <div className="flex items-start gap-3 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500 mt-1"
        />

        <div className="flex-1">
          {isEditing ? (
            <input
              ref={editInputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <span
              onDoubleClick={handleDoubleClick}
              className={`text-lg cursor-text ${todo.completed ? "line-through text-gray-500 dark:text-gray-400" : "text-gray-800 dark:text-white"}`}
            >
              {todo.text}
            </span>
          )}

          <div className="mt-2 flex items-center gap-2">
  {isEditingDate ? (
    <>
      <Input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="w-40 text-sm"
      />
      <button
        onClick={handleDateSave}
        className="text-xs bg-blue-500 text-white px-2 py-1 rounded"
      >
        Guardar
      </button>
      <button
        onClick={() => setIsEditingDate(false)}
        className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded"
      >
        Cancelar
      </button>
    </>
  ) : (
    <>
      {todo.dueDate && (
        <span
          className={`
            text-xs font-medium px-2 py-1 rounded inline-flex items-center gap-1
            ${isOverdue ? 'bg-red-100 text-red-600' : 
              new Date(todo.dueDate).getTime() - new Date().getTime() <= 3*24*60*60*1000
              ? 'bg-orange-100 text-orange-600'
              : 'bg-blue-100 text-blue-600'}
          `}
        >
          📅 {new Date(todo.dueDate).toLocaleDateString()}
          {isOverdue && ' (Atrasada)'}
        </span>
      )}
      <button
        onClick={() => setIsEditingDate(true)}
        className="text-xs text-blue-500 hover:text-blue-700"
      >
        {todo.dueDate ? 'Cambiar fecha' : 'Agregar fecha'}
      </button>
    </>
  )}
</div>

        </div>
      </div>

      <div className="flex gap-2">
        {!isEditing && (
          <Button
            onClick={handleDoubleClick}
            variant="secondary"
            className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 px-3 py-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </Button>
        )}
        <Button
          onClick={() => onDelete(todo.id)}
          variant="secondary"
          className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </Button>
      </div>
    </li>
  );
}
