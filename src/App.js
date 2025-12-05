import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TaskList from './components/TaskList';
import AddTask from './components/AddTask';
import ProgressBar from './components/ProgressBar';

const STORAGE_KEY_TASKS = 'todo-tasks';
const STORAGE_KEY_USER = 'todo-user';

// const todayString = () => {
//   const d = new Date();
//   // yyyy-mm-dd format required by date input
//   return d.toISOString().slice(0, 10);
// };

// Utility Functions for date filtering
const isToday = (dateStr) => {
  const taskDate = new Date(dateStr);
  const now = new Date();
  return (
    taskDate.getDate() === now.getDate() &&
    taskDate.getMonth() === now.getMonth() &&
    taskDate.getFullYear() === now.getFullYear()
  );
};

const isThisWeek = (dateStr) => {
  const taskDate = new Date(dateStr);
  const now = new Date();

  // Calculate week start (Sun) and end (Sat)
  const firstDay = new Date(now.setDate(now.getDate() - now.getDay()));
  const lastDay = new Date(firstDay);
  lastDay.setDate(firstDay.getDate() + 6);

  return taskDate >= firstDay && taskDate <= lastDay;
};

const isThisMonth = (dateStr) => {
  const taskDate = new Date(dateStr);
  const now = new Date();

  return (
    taskDate.getMonth() === now.getMonth() &&
    taskDate.getFullYear() === now.getFullYear()
  );
};

export default function App() {
  // User state
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_USER)) || null;
  });

  // Tasks state
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem(STORAGE_KEY_TASKS);
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  // Sidebar selection: 'all', 'today', 'week', 'month'
  const [filterBy, setFilterBy] = useState('all');

  // Task Search state
  const [searchText, setSearchText] = useState('');

  // Priority Sort state (null or 'low','medium','high')
  const [prioritySort, setPrioritySort] = useState(null);

  // Edit task mode
  const [taskToEdit, setTaskToEdit] = useState(null);

  // Saving user info to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  }, [user]);

  // Saving tasks to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
  }, [tasks]);

  // Handle Login 
  const handleLogin = (name, email) => {
    setUser({ name, email });
  };

  // Handle Logout 
  const handleLogout = () => {
    setUser(null);
    setTasks([]);
  };

  // Add Task
  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now().toString(), completed: false }]);
  };

  // Update Task
  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => (t.id === updatedTask.id ? updatedTask : t)));
    setTaskToEdit(null);
  };

  // Delete Task with confirm
  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(t => t.id !== id));
      alert('Task deleted successfully.');
    }
  };

  // Toggle task completion
  const toggleComplete = (id) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  // Filtered tasks based on sidebar and search, and sort by priority
  let filteredTasks = tasks;

  if (filterBy === 'today') {
    filteredTasks = filteredTasks.filter(t => isToday(t.dueDate));
  } else if (filterBy === 'week') {
    filteredTasks = filteredTasks.filter(t => isThisWeek(t.dueDate));
  } else if (filterBy === 'month') {
    filteredTasks = filteredTasks.filter(t => isThisMonth(t.dueDate));
  }

  if (searchText.trim() !== '') {
    filteredTasks = filteredTasks.filter(t =>
      t.title.toLowerCase().startsWith(searchText.toLowerCase())
    );
  }

  if (prioritySort) {
  filteredTasks = filteredTasks
    .filter(t => t.priority === prioritySort)
    .sort((a, b) => {
      const priorityOrder = { low: 1, medium: 2, high: 3 };
      return priorityOrder[b.priority] - priorityOrder[a.priority]; 
    });
}


  // Progress: count completed tasks over total filtered tasks
  const completedCount = filteredTasks.filter(t => t.completed).length;
  const totalCount = filteredTasks.length;

  // If user not logged in, show login form as modal
  if (!user) {
    return (
      <LoginModal onLogin={handleLogin} />
    );
  }

  return (
    <div className="app-container">
      <Sidebar
        user={user}
        onLogout={handleLogout}
        filterBy={filterBy}
        setFilterBy={setFilterBy}
        searchText={searchText}
        setSearchText={setSearchText}
        prioritySort={prioritySort}
        setPrioritySort={setPrioritySort}
      />

      <main className="main-content">
        <h1 className="page-title">
          {filterBy === 'today' ? 'Today\'s Tasks' :
            filterBy === 'week' ? 'This Week' :
              filterBy === 'month' ? 'This Month' :
                'All Tasks'}
        </h1>

        <ProgressBar completed={completedCount} total={totalCount} />

        <TaskList
          tasks={filteredTasks}
          onDelete={deleteTask}
          onToggleComplete={toggleComplete}
          onEdit={setTaskToEdit}
        />

        <AddTask
          onAdd={addTask}
          onUpdate={updateTask}
          editTask={taskToEdit}
          cancelEdit={() => setTaskToEdit(null)}
        />
      </main>
    </div>
  );
}

// Login Modal Component
function LoginModal({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === '' || email.trim() === '') {
      alert('Please fill out both fields.');
      return;
    }
    onLogin(name, email);
  };

  const handleCancel = () => {
    setName('');
    setEmail('');
  };

  return (
    <div className="login-modal-backdrop">
      <form className="login-modal" onSubmit={handleSubmit}>
        <h2>Enter your information</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <div className="login-modal-buttons">
          <button type="button" className="btn cancel" onClick={handleCancel}>
            Cancel
          </button>
          <button type="submit" className="btn save">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

