import { useState, useEffect } from 'react';
import { TodoItem } from './components/TodoItem';
import { Plus, Sparkles, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/todos')
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error('Failed to fetch todos:', err))
      .finally(() => setLoading(false));
  }, []);

  const activeTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);
  const progress = todos.length > 0 ? (completedTodos.length / todos.length) * 100 : 0;

  useEffect(() => {
    if (todos.length > 0 && activeTodos.length === 0) {
      triggerConfetti();
    }
  }, [todos.length, activeTodos.length]);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      try {
        const res = await fetch('/api/todos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: inputValue.trim() }),
        });
        const newTodo = await res.json();
        setTodos([...todos, newTodo]);
        setInputValue('');
      } catch (err) {
        console.error('Failed to add todo:', err);
      }
    }
  };

  const toggleComplete = async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      const updated = await res.json();
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      console.error('Failed to toggle todo:', err);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await fetch(`/api/todos/${id}`, { method: 'DELETE' });
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error('Failed to delete todo:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-300/30 rounded-full blur-[120px] mix-blend-multiply filter animate-blob" />
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-300/30 rounded-full blur-[120px] mix-blend-multiply filter animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 left-[20%] w-[600px] h-[600px] bg-pink-300/30 rounded-full blur-[120px] mix-blend-multiply filter animate-blob animation-delay-4000" />

      <div className="max-w-2xl mx-auto py-12 px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 backdrop-blur-md border border-white/20 text-indigo-600 text-sm font-medium mb-4 shadow-sm"
          >
            <Sparkles className="size-4" />
            <span>Productivity Boost</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl font-black tracking-tight text-gray-900 mb-2"
          >
            Task<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Master</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-500 text-lg"
          >
            Focus on what matters most today
          </motion.p>
        </div>

        {/* Main Card */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-100 ring-1 ring-white/50 p-8"
        >
          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex justify-between items-end mb-2">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Daily Progress</h3>
                <span className="text-2xl font-bold text-indigo-600">{Math.round(progress)}%</span>
            </div>
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden p-1">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow-lg shadow-indigo-200"
                />
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={addTodo} className="mb-8 relative group">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/50 outline-none transition-all placeholder:text-gray-400 text-lg shadow-inner"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="absolute right-2 top-2 bottom-2 aspect-square bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center group-focus-within:scale-100 scale-95"
            >
              <Plus className="size-6 transition-transform group-hover:rotate-90" />
            </button>
          </form>

          {/* Todo Lists */}
          <div className="space-y-8">
            {/* Loading State */}
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                <p className="text-gray-400 mt-4">Loading tasks...</p>
              </div>
            )}

            {!loading && (
              <>
                {/* Active Todos */}
                <AnimatePresence mode='popLayout'>
                    {activeTodos.length > 0 && (
                    <motion.div layout>
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 pl-1">
                            To Do - {activeTodos.length}
                        </h2>
                        <motion.div layout className="space-y-3">
                            <AnimatePresence mode='popLayout'>
                                {activeTodos.map((todo) => (
                                    <TodoItem
                                        key={todo.id}
                                        todo={todo}
                                        onToggleComplete={toggleComplete}
                                        onDelete={deleteTodo}
                                    />
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                    )}
                </AnimatePresence>

                {/* Completed Todos */}
                <AnimatePresence mode='popLayout'>
                    {completedTodos.length > 0 && (
                    <motion.div layout>
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 pl-1 flex items-center gap-2">
                            Completed
                            <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-xs">
                                {completedTodos.length}
                            </span>
                        </h2>
                        <motion.div layout className="space-y-3 opacity-60 hover:opacity-100 transition-opacity">
                            <AnimatePresence mode='popLayout'>
                                {completedTodos.map((todo) => (
                                    <TodoItem
                                        key={todo.id}
                                        todo={todo}
                                        onToggleComplete={toggleComplete}
                                        onDelete={deleteTodo}
                                    />
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                    )}
                </AnimatePresence>

                {/* Empty State */}
                {todos.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-50 text-indigo-200 rounded-3xl mb-4 rotate-12">
                        <Trophy className="size-10" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">All tasks completed!</h3>
                    <p className="text-gray-500 max-w-[200px] mx-auto">
                      Enjoy your day or add new tasks to keep going.
                    </p>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </motion.div>
        
        <div className="text-center mt-8 text-gray-400 text-sm">
            Designed with <span className="text-red-400">♥</span> by Figma Make
        </div>
      </div>
    </div>
  );
}
