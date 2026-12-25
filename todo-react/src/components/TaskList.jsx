function TaskList({ tasks, onDelete, onComplete }) {
  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id}>
          <span
            onClick={() => onComplete(task.id)}
            style={{
              textDecoration: task.completed
                ? "line-through"
                : "none"
            }}
          >
            {task.title}
          </span>

          <button onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;