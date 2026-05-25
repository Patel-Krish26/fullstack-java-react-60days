import { useState } from "react";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

function TodoApp(){
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState<string>("");
    const [editId, setEditId] = useState<number | null>(null);
    const [editText, setEditText] = useState<string>("");

    //Add
    const addTodo = () => {

        if (input.trim() === "") return;

        const newTodo: Todo = {
            id: Date.now(),
            text: input.trim(),
            completed: false,
        };

        setTodos([...todos, newTodo]);
        setInput("");
    };

    //Delete
    const deleteTodo = (id: number) => {
        const filtered = todos.filter((todo) => todo.id !== id);
        setTodos(filtered);
    };

    //toggle
    const toggleTodo = (id: number) => {
        const updated = todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        setTodos(updated);
    };

    //edit
    const startEdit = (id: number, text: string) => {
        setEditId(id);
        setEditText(text);
    };

    //save
    const saveEdit = () => {
        if (editText.trim() === "") return;
        const updated = todos.map((todo) =>
            todo.id === editId ? {...todo, text: editText.trim()} : todo
        );
        setTodos(updated);
        setEditId(null);
        setEditText("");
    };

    const cancelEdit = () => {
        setEditId(null);
        setEditText("");
    };









    return (
        <div>
            <h2>Todo App</h2>

            <input
                type="text"
                placeholder="Enter todo..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={addTodo}>Add</button>

            {/* Conditional Rendering */}
            {todos.length === 0 ? (
                <p> No Todos Available</p>
            ) : (
                <ul>
                    {todos.map((todo) => (
                        <li key={todo.id}>
                            {editId === todo.id ? (
                                // Edit Mode
                                <>
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                    />
                                    <button onClick={saveEdit}>Save</button>
                                    <button onClick={cancelEdit}>Cancel</button>
                                </>
                            ) : (

                                // Normal Mode
                                <>

                                    {todo.text}

                                    <button onClick={() => startEdit(todo.id, todo.text)}>
                                        Edit
                                    </button>
                                    <button onClick={() => deleteTodo(todo.id)}>
                                        Delete
                                    </button>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );









}

export default TodoApp;