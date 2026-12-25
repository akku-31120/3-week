import { useState } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (title) => {
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title,
        completed: false
      }
    ]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completeTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  return (
    <div className="container">
      <Header />

      <AddTask onAdd={addTask} />

      <h2>My Tasks ({tasks.length})</h2>

      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
        onComplete={completeTask}
      />
    </div>
  );
}

export default App;