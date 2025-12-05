import React, { useState, useEffect } from 'react';

// const emptyTask = {
//   title: '',
//   dueDate: '',
//   priority: 'medium'
// };

export default function AddTask({ onAdd, onUpdate, editTask, cancelEdit }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDueDate(editTask.dueDate);
      setPriority(editTask.priority);
    } else {
      setTitle('');
      setDueDate('');
      setPriority('medium');
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '' || dueDate === '') {
      alert('Please fill out all fields.');
      return;
    }

    const taskData = {
      title,
      dueDate,
      priority
    };

    if (editTask) {
      onUpdate({ ...editTask, ...taskData });
    } else {
      onAdd(taskData);
    }

    setTitle('');
    setDueDate('');
    setPriority('medium');
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <div className="add-task-left">
        <button type="submit" className="add-task-button">
          {editTask ? '⯅' : '✚'}
        </button>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>

      <div className="add-task-right">
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          required
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
          required
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {editTask && <button type="button" className="cancel-edit-btn" onClick={cancelEdit}>Cancel</button>}
      </div>
    </form>
  );
}

