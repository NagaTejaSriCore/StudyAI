
import TaskCard from "./TaskCard";

function TaskList({ tasks, onUpdateTask }) {
  return (
    <div className="task-list" id="tasks">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks available. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onUpdateTask={onUpdateTask}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;
