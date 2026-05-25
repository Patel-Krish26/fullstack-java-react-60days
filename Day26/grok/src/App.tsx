import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

interface Task {
    id: number;
    text: string;
    completed: boolean;
    createdAt: string;     // ISO date string
    customDate?: string; // 👈 NEW
    dueDate?: string; // 👈 NEW (planning date)
    updatedAt?: string;    // Optional - only when edited
}

function Navbar() {
    const location = useLocation();
    return (
        <nav className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-50">
            <div className="max-w-4xl mx-auto px-8 py-5 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-pink-400">TodoApp</Link>
                <div className="flex gap-8 text-sm font-medium">
                    <Link
                        to="/"
                        className={location.pathname === '/' ? 'text-pink-400' : 'text-zinc-400 hover:text-pink-400'}
                    >
                        Home
                    </Link>
                    <Link
                        to="/todo"
                        className={location.pathname === '/todo' ? 'text-pink-400' : 'text-zinc-400 hover:text-pink-400'}
                    >
                        My Tasks
                    </Link>
                </div>
            </div>
        </nav>
    );
}

// Home Page
function Home() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-8">
            <div className="text-center max-w-md">
                <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
                    Advanced Todo
                </h1>
                <p className="text-zinc-400 text-xl mb-10">Day 26 Mini Project</p>
                <Link
                    to="/todo"
                    className="inline-block bg-pink-600 hover:bg-pink-700 px-10 py-4 rounded-2xl font-medium text-lg transition-all"
                >
                    Go to My Tasks →
                </Link>
            </div>
        </div>
    );
}

// Main Todo App
function TodoApp() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState('');
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState('');
    const [editDate, setEditDate] = useState('');
    const [dueDate, setDueDate] = useState('');

    // Load tasks from localStorage
    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    // Save tasks to localStorage
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        const task: Task = {
            id: Date.now(),
            text: newTask.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
            dueDate: dueDate || undefined // 👈 SAVE DATE
        };

        setTasks([...tasks, task]);
        setNewTask('');
        setDueDate(''); // reset
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
        if (editingId === id) setEditingId(null);
    };

    const startEditing = (task: Task) => {
        setEditingId(task.id);
        setEditText(task.text);

        // 👇 VERY IMPORTANT
        setEditDate(task.dueDate || '');
    };

    const saveEdit = () => {
        if (!editText.trim() || editingId === null) return;

        setTasks(tasks.map(task =>
            task.id === editingId
                ? {
                    ...task,
                    text: editText.trim(),
                    updatedAt: new Date().toISOString(),
                    dueDate: editDate || undefined // 🔥 THIS LINE FIXES YOUR ISSUE
                }
                : task
        ));

        setEditingId(null);
        setEditText('');
        setEditDate('');
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditText('');
    };

    const clearCompleted = () => {
        setTasks(tasks.filter(task => !task.completed));
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'active') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    const activeCount = tasks.filter(task => !task.completed).length;

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-3">My Tasks</h1>
                    <p className="text-zinc-400">Persistent Todo with Edit & Date</p>
                </div>

                {/* Add Task Form */}
                <form onSubmit={addTask} className="mb-10">
                    <div className="flex gap-3">

                        {/* TEXT INPUT */}
                        <input
                            type="text"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="What needs to be done?"
                            className="flex-1 bg-zinc-900 border border-zinc-700 rounded-2xl px-6 py-4 text-white"
                        />

                        {/* 🔥 DATE INPUT */}
                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="bg-zinc-900 border border-zinc-700 rounded-2xl px-4 text-white"
                        />

                        <button
                            type="submit"
                            className="bg-pink-600 hover:bg-pink-700 px-8 rounded-2xl"
                        >
                            Add
                        </button>
                    </div>
                </form>

                {/* Filters */}
                <div className="flex justify-between items-center mb-6 px-2">
                    <div className="flex gap-2">
                        {(['all', 'active', 'completed'] as const).map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-5 py-2 rounded-xl text-sm capitalize transition-all ${filter === f
                                        ? 'bg-pink-600 text-white'
                                        : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    {activeCount > 0 && (
                        <p className="text-sm text-zinc-400">
                            {activeCount} active task{activeCount !== 1 ? 's' : ''}
                        </p>
                    )}
                </div>

                {/* Task List */}
                <div className="space-y-3 mb-10">
                    {filteredTasks.length === 0 ? (
                        <div className="text-center py-16 text-zinc-500">
                            No tasks found
                        </div>
                    ) : (
                        filteredTasks.map((task) => (
                            <div
                                key={task.id}
                                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4 group"
                            >
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                    className="w-6 h-6 accent-pink-500 cursor-pointer"
                                />

                                {editingId === task.id ? (
                                    // Edit Mode
                                    <div className="flex-1 flex flex-col gap-2">

                                        {/* TEXT INPUT */}
                                        <input
                                            type="text"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-white"
                                        />

                                        {/* 🔥 DATE INPUT */}
                                        <input
                                            type="date"
                                            value={editDate}
                                            onChange={(e) => setEditDate(e.target.value)}
                                            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-white"
                                        />

                                        <div className="flex gap-2">
                                            <button onClick={saveEdit} className="bg-emerald-600 px-4 py-2 rounded-xl text-sm">
                                                Save
                                            </button>
                                            <button onClick={cancelEdit} className="bg-zinc-700 px-4 py-2 rounded-xl text-sm">
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // Normal View
                                    <>
                                        <span
                                            onClick={() => startEditing(task)}
                                            className={`flex-1 text-lg cursor-pointer hover:text-pink-400 transition-colors ${task.completed ? 'line-through text-zinc-500' : 'text-white'
                                                }`}
                                        >
                                            {task.text}
                                        </span>

                                            <div className="text-xs text-zinc-500 flex flex-col items-end">

                                                {/* CREATED DATE */}
                                                <span>
                                                    Created: {new Date(task.createdAt).toLocaleDateString()}
                                                </span>

                                                {/* 🔥 DUE DATE */}
                                                {task.dueDate && (
                                                    <span className="text-yellow-400">
                                                        Due: {new Date(task.dueDate).toLocaleDateString()}
                                                    </span>
                                                )}

                                                {task.updatedAt && (
                                                    <span className="text-emerald-400">Edited</span>
                                                )}
                                            </div>

                                        <button
                                            onClick={() => deleteTask(task.id)}
                                            className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 px-3 py-1 transition-all"
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>

                {/* Footer Actions */}
                {tasks.length > 0 && (
                    <div className="flex justify-center">
                        <button
                            onClick={clearCompleted}
                            className="text-sm text-zinc-400 hover:text-red-400 transition-colors"
                        >
                            Clear Completed
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/todo" element={<TodoApp />} />
            </Routes>
        </>
    );
}

export default App;