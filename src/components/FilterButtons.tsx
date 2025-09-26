interface FilterButtonsProps {
  currentFilter: "all" | "active" | "completed";
  onFilterChange: (filter: "all" | "active" | "completed") => void;
  todoCount: {
    total: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

export default function FilterButtons({
  currentFilter,
  onFilterChange,
  todoCount,
  onClearCompleted,
}: FilterButtonsProps) {
  const filterButtons = [
    { key: "all" as const, label: "ทั้งหมด", count: todoCount.total },
    { key: "active" as const, label: "ยังไม่เสร็จ", count: todoCount.active },
    {
      key: "completed" as const,
      label: "เสร็จแล้ว",
      count: todoCount.completed,
    },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      {/* Filter Buttons */}
      <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
        {filterButtons.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              currentFilter === filter.key
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            {filter.label}
            {filter.count > 0 && (
              <span
                className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                  currentFilter === filter.key
                    ? "bg-blue-400 text-blue-100"
                    : "bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300"
                }`}
              >
                {filter.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Summary and Clear Button */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {todoCount.active > 0
            ? `เหลือ ${todoCount.active} รายการ`
            : "ทำเสร็จหมดแล้ว! 🎉"}
        </span>

        {todoCount.completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md transition-colors duration-200"
          >
            ลบที่เสร็จแล้ว ({todoCount.completed})
          </button>
        )}
      </div>
    </div>
  );
}
