const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks.length) return <div className="card">No tasks yet</div>;
  return (
    <div className="grid">
      {tasks.map((task) => (
        <div key={task.id} className="card task">
          <div className="task-head">
            <h3>{task.title}</h3>
            <span className={`badge ${task.status.replace(' ', '').toLowerCase()}`}>{task.status}</span>
          </div>
          <p className="muted">{task.description || 'No description'}</p>
          <div className="task-actions">
            <button className="ghost" onClick={() => onEdit(task)}>Edit</button>
            <button className="danger" onClick={() => onDelete(task.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
