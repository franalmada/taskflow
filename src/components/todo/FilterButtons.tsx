'use client';

// ... imports y tipos

export function FilterButtons({
  currentFilter,
  onFilterChange,
}: {
  currentFilter: "all" | "active" | "completed";
  onFilterChange: (filter: "all" | "active" | "completed") => void;
}) {
  const filters = [
    { value: "all" as const, label: "Todas" },
    { value: "active" as const, label: "Activas" },
    { value: "completed" as const, label: "Completadas" },
  ];

  return (
    <div className="flex gap-2 mb-6 justify-center">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentFilter === filter.value
              ? "bg-blue-500 text-white shadow-md"
              : "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}