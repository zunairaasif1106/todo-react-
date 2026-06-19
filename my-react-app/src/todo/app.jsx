import { useState } from "react";
import "./style.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);

  const addTodo = () => {
    if (task === "") {
      alert("Enter task");
      return;
    }
    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, task: task } : todo
        )
      );
      setEditId(null);
    } else {
      let obj = {
        id: Date.now(),
        task: task,
      };
      setTodos([...todos, obj]);
    }
    setTask("");
    setShowForm(false);
  };

  const deleteTodo = (id) => {
    let newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  const deleteAll = () => {
    setTodos([]);
  };

  const editTodo = (todo) => {
    setTask(todo.task);
    setEditId(todo.id);
    setShowForm(true);
  };

  return (
    <div className="main">
      <div className="phone">
        {showForm ? (
          <>
            <h1>{editId ? "Edit Todo" : "Add Todo"}</h1>

            <input
              type="text"
              placeholder="What needs to be done?"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />

            <button className="done-btn" onClick={addTodo}>
              {editId ? "Update" : "Add"}
            </button>

            <button className="cancel-btn" onClick={() => {
              setShowForm(false);
              setTask("");
              setEditId(null);
            }}>
              Back
            </button>
          </>
        ) : (
          <>
            <h1>Todos</h1>

            {todos.length === 0 ? (
              <div className="empty">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/6195/6195678.png"
                  alt="empty"
                />
                <p>No Tasks Yet</p>
                <span>Todos you add will appear here</span>
              </div>
            ) : (
              <>
                <div className="list">
                  {todos.map((todo) => (
                    <div className="card" key={todo.id}>
                      <p>{todo.task}</p>

                      <div>
                        <button onClick={() => editTodo(todo)}>
                          Edit
                        </button>

                        <button onClick={() => deleteTodo(todo.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="delete-all" onClick={deleteAll}>
                  Delete All
                </button>
              </>
            )}

            <button className="add-btn" onClick={() => setShowForm(true)}>
              +
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;