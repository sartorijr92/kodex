import { FilterType } from '../types/todo';
import { ListTodo, CheckCircle2, Circle, Trash2 } from 'lucide-react';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

export const FilterBar = ({
  filter,
  onFilterChange,
  stats,
  onClearCompleted,
}: FilterBarProps) => {
  const filters: { value: FilterType; label: string; icon: React.ReactNode }[] = [
    { value: 'all', label: 'Todas', icon: <ListTodo size={18} /> },
    { value: 'active', label: 'Ativas', icon: <Circle size={18} /> },
    { value: 'completed', label: 'Concluídas', icon: <CheckCircle2 size={18} /> },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                filter === f.value
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {f.icon}
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            <span className="font-semibold">{stats.active}</span> ativa
            {stats.active !== 1 && 's'} de{' '}
            <span className="font-semibold">{stats.total}</span>
          </div>

          {stats.completed > 0 && (
            <button
              onClick={onClearCompleted}
              className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={16} />
              Limpar concluídas
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
