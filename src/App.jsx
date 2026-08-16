import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="app">
      <motion.div
        className="todo-container"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>My To-Do List</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <button onClick={addTask}>
            Add
          </button>
        </div>

        <div className="task-list">
          <AnimatePresence>
            {tasks.map((item) => (
              <motion.div
                key={item.id}
                className={`task ${
                  item.completed ? "completed" : ""
                }`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.3 }}
              >
                <span
                  onClick={() => toggleTask(item.id)}
                >
                  {item.completed ? "✅" : "⭕"} {item.text}
                </span>

                <button
                  onClick={() => deleteTask(item.id)}
                >
                  🗑️
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <p className="counter">
          {tasks.length} task{tasks.length !== 1 ? "s" : ""}
        </p>
      </motion.div>
    </div>
  );
}

export default App;
