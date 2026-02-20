import { useState } from "react";
import "./todo.css";

function TodoList() {




    const [task, setTask] = useState(() => {
        const savedTasks = localStorage.getItem("task");

    })

  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [dragIndex, setDragIndex] = useState(null);


  const addTask = () => {
    if (input.trim() === "" ) return;

    setTasks([...tasks, { text: input, status: "Pending" }]);
    setInput("");
  };

  const toggleStatus = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index
        ? {
            ...task,
            status:
              task.status === "Pending" ? "Finished" : "Pending",
          }
        : task
    );

    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const sortByName = () => {
    setTasks([...tasks].sort((a, b) =>
      a.text.localeCompare(b.text)
    ));
  };

  const sortByStatus = () => {
    setTasks([...tasks].sort((a, b) =>
      a.status.localeCompare(b.status)
    ));
  };







  const handleDragStart = (index) => {
    setDragIndex(index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (index) => {
    const updatedTasks = [...tasks];
    const draggedItem = updatedTasks[dragIndex];

    updatedTasks.splice(dragIndex, 1);
    updatedTasks.splice(index, 0, draggedItem);

    setTasks(updatedTasks);
    setDragIndex(null);
  };










  return (
    <div className="container">
      <h1>  To-Do List</h1>

      <div className="input-area">
        <input
          type="text"
          value={input}
          placeholder="Add a task..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="sort-area">
        <button onClick={sortByName}>Sort A–Z</button>
        <button onClick={sortByStatus}>Sort by Status</button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li
            key={index}
            className={task.status === "Finished" ? "done" : ""}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(index)}
          >
            <span>
              {task.text}
              <small> ({task.status})</small>
            </span>

            <div className="actions">
              <button
                className="status-btn"
                onClick={() => toggleStatus(index)}
              >
                Done
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(index)}
              >
                Cancel
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
