
import { useState } from "react";

function App() {

    // Stores all todo items
    const [todos, setTodos] = useState([]);

    // Stores the text entered by the user
    const [input, setInput] = useState("");

    // Add a new todo
    function addTodo() {
        if (input.trim() === "") return;

        const newTodo = {
            id: Date.now(),
            text: input,
            completed: false
        };

        setTodos([...todos, newTodo]);
        setInput("");
    }

    // Delete a todo using its ID
    function deleteTodo(id) {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    // Mark a todo as completed or incomplete
    function toggleTodo(id) {
        setTodos(todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        ));
    }

    return (
        <div>
            <h1>Todo List</h1>

            {/* Input field */}
            <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Enter a task"
            />

            <button onClick={addTodo}>Add</button>

            {/* Display todos */}
            {todos.map(todo => (
                <div key={todo.id}>

                    <span
                        onClick={() => toggleTodo(todo.id)}
                        style={{
                            textDecoration: todo.completed
                                ? "line-through"
                                : "none"
                        }}
                    >
                        {todo.text}
                    </span>

                    <button onClick={() => deleteTodo(todo.id)}>
                        Delete
                    </button>

                </div>
            ))}
        </div>
    );
}

export default App;
