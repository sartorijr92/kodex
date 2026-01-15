import { useTodos } from './hooks/useTodos';
import { AddTodo } from './components/AddTodo';
import { TodoItem } from './components/TodoItem';
import { FilterBar } from './components/FilterBar';
import { CheckCircle } from 'lucide-react';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    stats,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <CheckCircle className="text-primary-500" size={48} />
            <h1 className="text-5xl font-bold text-gray-900">
              Kodex <span className="text-primary-500">Todo</span>
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Organize suas tarefas com elegância e eficiência
          </p>
        </div>

        {/* Add Todo Form */}
        <div className="mb-6">
          <AddTodo onAdd={addTodo} />
        </div>

        {/* Filter Bar */}
        <div className="mb-6">
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            stats={stats}
            onClearCompleted={clearCompleted}
          />
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <div className="text-gray-400 mb-4">
                <CheckCircle size={64} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {filter === 'completed'
                  ? 'Nenhuma tarefa concluída'
                  : filter === 'active'
                  ? 'Nenhuma tarefa ativa'
                  : 'Nenhuma tarefa ainda'}
              </h3>
              <p className="text-gray-500">
                {filter === 'all' &&
                  'Adicione sua primeira tarefa para começar!'}
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>
            Feito com ❤️ para MacBook M4 Air • {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
