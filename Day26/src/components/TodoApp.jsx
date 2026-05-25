import { useState, useEffect } from "react";

function TodoApp() {
    // Load from localStorage initially
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem("todos");
        return saved ? JSON.parse(saved) : [];
    });

    const [input, setInput] = useState("");
    const [filter, setFilter] = useState("all");
    const [editId, setEditId] = useState(null);

    // Save to localStorage whenever todos change
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    // Add or Update Todo
    const handleAdd = () => {
        if (!input.trim()) return;

        if (editId) {
            // Update existing todo
            const updated = todos.map((t) =>
                t.id === editId ? { ...t, text: input } : t
            );
            setTodos(updated);
            setEditId(null);
        } else {
            // Add new todo
            const newTodo = {
                id: Date.now(),
                text: input,
                completed: false,
            };
            setTodos([...todos, newTodo]);
        }

        setInput("");
    };

    // Delete
    const deleteTodo = (id) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    // Toggle complete
    const toggleTodo = (id) => {
        setTodos(
            todos.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    // Edit
    const editTodo = (todo) => {
        setInput(todo.text);
        setEditId(todo.id);
    };

    // Filter logic
    const filteredTodos = todos.filter((t) => {
        if (filter === "completed") return t.completed;
        if (filter === "pending") return !t.completed;
        return true;
    });

    return (
        <div>
            <h2>Todo App</h2>

            {/* Input */}
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter task..."
            />
            <button onClick={handleAdd}>
                {editId ? "Update" : "Add"}
            </button>

            {/* Filters */}
            <div style={{ margin: "10px 0" }}>
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("completed")}>
                    Completed
                </button>
                <button onClick={() => setFilter("pending")}>
                    Pending
                </button>
            </div>

            {/* List */}
            {filteredTodos.length === 0 ? (
                <p>No Todos</p>
            ) : (
                <ul>
                    {filteredTodos.map((todo) => (
                        <li key={todo.id}>
                            <span
                                onClick={() => toggleTodo(todo.id)}
                                style={{
                                    textDecoration: todo.completed
                                        ? "line-through"
                                        : "none",
                                    cursor: "pointer",
                                }}
                            >
                                {todo.text}
                            </span>

                            <button onClick={() => editTodo(todo)}>Edit</button>
                            <button onClick={() => deleteTodo(todo.id)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TodoApp;