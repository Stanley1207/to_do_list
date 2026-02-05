import { Trash2, Circle, CheckCircle2, GripVertical } from 'lucide-react';
import type { Todo } from '../App';
import { motion } from 'motion/react';

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggleComplete, onDelete }: TodoItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
      whileHover={{ scale: 1.01 }}
      className={`group flex items-center gap-3 p-4 rounded-xl border transition-colors duration-200 shadow-sm ${
        todo.completed
          ? 'bg-gray-50/50 border-gray-100'
          : 'bg-white border-white/50 hover:border-indigo-200 hover:shadow-indigo-100/50 hover:shadow-lg'
      }`}
    >
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={() => onToggleComplete(todo.id)}
        className="flex-shrink-0 relative"
      >
        <motion.div
            initial={false}
            animate={{ 
                scale: todo.completed ? 1 : 0,
                opacity: todo.completed ? 1 : 0 
            }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="absolute inset-0 flex items-center justify-center text-purple-500"
        >
            <CheckCircle2 className="size-6 fill-purple-100" />
        </motion.div>
        <motion.div
            initial={false}
            animate={{ 
                scale: todo.completed ? 0 : 1,
                opacity: todo.completed ? 0 : 1 
            }}
             transition={{ duration: 0.1 }}
        >
            <Circle className="size-6 text-gray-300 group-hover:text-indigo-400" />
        </motion.div>
      </motion.button>

      <span
        className={`flex-1 transition-all duration-300 ${
          todo.completed
            ? 'text-gray-400 line-through decoration-gray-300'
            : 'text-gray-700 font-medium'
        }`}
      >
        {todo.text}
      </span>

      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onDelete(todo.id)}
          className="p-2 rounded-lg text-gray-400 opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
          aria-label="Delete task"
        >
          <Trash2 className="size-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
