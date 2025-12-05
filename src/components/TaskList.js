import React from 'react';

export default function TaskList({ tasks, onDelete, onToggleComplete, onEdit }) {
  if (tasks.length === 0) {
    return <p className="empty-tasks">No tasks to display.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <div className="task-main">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
            />
            <div className="task-content">
              <strong>{task.title}</strong>
              <small>Due: {task.dueDate}</small>
              <small>Priority: {task.priority}</small>
            </div>
          </div>
          <div className="task-actions">
            <button onClick={() => onEdit(task)} className="edit-btn">Edit</button>
            <button onClick={() => onDelete(task.id)} className="delete-btn">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

