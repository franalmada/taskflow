'use client';

import { useTodos } from '@/hooks/useTodos';
import { TodoForm } from '@/components/todo/TodoForm';
import { TodoList } from '@/components/todo/TodoList';
import { FilterButtons } from '@/components/todo/FilterButtons';

export default function Home() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, updateTodoDueDate, filter, setFilter } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 transition-colors">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Tarjeta principal */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 transition-colors">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-4 md:mb-8 gap-4">
            <h1 className="text-5xl md:text-6xl font-extrabold text-center md:text-left 
                           bg-clip-text text-transparent 
                           bg-gradient-to-r from-blue-500 to-indigo-600 
                           dark:from-purple-400 dark:to-pink-500 
                           drop-shadow-lg">
              To-Do List Pro
            </h1>
          </div>

          {/* Subtítulo */}
          <p className="text-center md:text-left text-gray-600 dark:text-gray-300 mb-8 text-lg md:text-xl font-medium tracking-wide">
            Organiza tus tareas de manera eficiente y mantén tu día bajo control
          </p>
          
          {/* Formulario */}
          <TodoForm onAddTodo={addTodo} />
          
          {/* Filtros */}
          <div className="my-6">
            <FilterButtons currentFilter={filter} onFilterChange={setFilter} />
          </div>
          
          {/* Lista de tareas */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 transition-colors shadow-inner">
            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
              onUpdateDueDate={updateTodoDueDate}
            />
          </div>
          
          {/* Footer con conteo */}
          <div className="mt-6 text-center text-gray-500 dark:text-gray-400 text-sm">
            {todos.length} tarea{todos.length !== 1 ? 's' : ''} {filter !== 'all' ? `(${filter})` : ''}
          </div>

        </div>
      </div>
    </div>
  );
}
