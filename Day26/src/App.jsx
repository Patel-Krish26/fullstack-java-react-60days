//import { useEffect, useState } from "react";
//import Header from "./components/Header";
//import TodoForm from "./components/TodoForm";
//import TodoItem from "./components/TodoItem";
//import Filter from "./components/Filter";

//type Todo = {
//    id: number;
//    text: string;
//    completed: boolean;
//};

//function App() {

//    // ===============================
//    // STATE
//    // ===============================
//    const [todos, setTodos] = useState<Todo[]>([]);
//    const [filter, setFilter] = useState("all");

//    // ===============================
//    // LOAD FROM LOCAL STORAGE
//    // ===============================
//    useEffect(() => {
//        const data = localStorage.getItem("todos");
//        if (data) setTodos(JSON.parse(data));
//    }, []);

//    // ===============================
//    // SAVE TO LOCAL STORAGE
//    // ===============================
//    useEffect(() => {
//        localStorage.setItem("todos", JSON.stringify(todos));
//    }, [todos]);

//    // ===============================
//    // ADD TODO
//    // ===============================
//    function addTodo(text: string) {
//        const newTodo = {
//            id: Date.now(),
//            text,
//            completed: false
//        };

//        setTodos([...todos, newTodo]);
//    }

//    // ===============================
//    // DELETE TODO
//    // ===============================
//    function deleteTodo(id: number) {
//        setTodos(todos.filter(t => t.id !== id));
//    }

//    // ===============================
//    // TOGGLE TODO
//    // ===============================
//    function toggleTodo(id: number) {
//        setTodos(
//            todos.map(t =>
//                t.id === id ? { ...t, completed: !t.completed } : t
//            )
//        );
//    }

//    // ===============================
//    // FILTER LOGIC
//    // ===============================
//    function getFilteredTodos() {
//        if (filter === "completed") {
//            return todos.filter(t => t.completed);
//        }
//        if (filter === "pending") {
//            return todos.filter(t => !t.completed);
//        }
//        return todos;
//    }

//    const filteredTodos = getFilteredTodos();

//    // ===============================
//    // UI
//    // ===============================
//    return (
//        <div className="bg-black min-h-screen text-white">

//            <Header />

//            <TodoForm onAdd={addTodo} />

//            <Filter setFilter={setFilter} />

//            {filteredTodos.length === 0 && (
//                <p className="text-center mt-4">No todos</p>
//            )}

//            <div className="flex flex-col items-center mt-4">
//                {filteredTodos.map(todo => (
//                    <TodoItem
//                        key={todo.id}
//                        id={todo.id}
//                        text={todo.text}
//                        completed={todo.completed}
//                        onDelete={deleteTodo}
//                        onToggle={toggleTodo}
//                    />
//                ))}
//            </div>

//        </div>
//    );
//}

//export default App; // tsx


import TodoApp from "./components/TodoApp";

function App() {
    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>🚀 Day 26 - Advanced Todo App</h1>
            <TodoApp />
        </div>
    );
}

export default App;