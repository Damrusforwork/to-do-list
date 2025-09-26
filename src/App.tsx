import { useMemo } from "react";
import "./App.css";
import FilterButtons from "./components/FilterButtons";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useTodoStore } from "./store/store";

function App() {
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    filter,
    setFilter,
  } = useTodoStore();

  // Filter todos based on current filter
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((todo) => !todo.completed);
      case "completed":
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // Calculate counts
  const todoCount = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((todo) => !todo.completed).length,
      completed: todos.filter((todo) => todo.completed).length,
    }),
    [todos]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            📝 Todo List
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            จัดการสิ่งที่ต้องทำของคุณอย่างมีประสิทธิภาพ
          </p>
        </header>

        {/* Todo Form */}
        <TodoForm onAddTodo={addTodo} />

        {/* Filter Buttons */}
        {todos.length > 0 && (
          <FilterButtons
            currentFilter={filter}
            onFilterChange={setFilter}
            todoCount={todoCount}
            onClearCompleted={clearCompleted}
          />
        )}

        {/* Todo List */}
        <div className="mt-6">
          <TodoList
            todos={filteredTodos}
            onToggleTodo={toggleTodo}
            onDeleteTodo={deleteTodo}
            onEditTodo={editTodo}
          />
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <footer className="mt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              � <strong>เคล็ดลับ:</strong> Double-click เพื่อแก้ไข, Hover
              เพื่อดูปุ่มต่างๆ
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}

export default App;
