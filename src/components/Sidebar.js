import React from 'react';

const icons = {
  today: '☀️',
  week: '📅',
  month: '🗓️',
  all: '📋',
  logout: '🔓',
  user: '👤'
};

export default function Sidebar({
  user,
  onLogout,
  filterBy,
  setFilterBy,
  searchText,
  setSearchText,
  prioritySort,
  setPrioritySort
}) {
  return (
    <aside className="sidebar">
      <div className="user-profile">
        <div className="user-icon">{icons.user}</div>
        <div>
          <strong>{user.name}</strong>
          <br />
          <small>{user.email}</small>
        </div>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Search"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${filterBy === 'all' ? 'active' : ''}`}
          onClick={() => setFilterBy('all')}
          title="All tasks"
        >
          <span>{icons.all}</span> All tasks
        </button>
        <button
          className={`nav-item ${filterBy === 'today' ? 'active' : ''}`}
          onClick={() => setFilterBy('today')}
          title="Today"
        >
          <span>{icons.today}</span> My day
        </button>
        <button
          className={`nav-item ${filterBy === 'week' ? 'active' : ''}`}
          onClick={() => setFilterBy('week')}
          title="This week"
        >
          <span>{icons.week}</span> This week
        </button>
        <button
          className={`nav-item ${filterBy === 'month' ? 'active' : ''}`}
          onClick={() => setFilterBy('month')}
          title="This month"
        >
          <span>{icons.month}</span> This month
        </button>
        
      </nav>

      <div className="priority-filter">
        <span>Filter by priority:</span>
        <select
          value={prioritySort || ''}
          onChange={e => setPrioritySort(e.target.value || null)}
        >
          <option value="">None</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button className="logout-btn" onClick={onLogout}>
        {icons.logout} Logout
      </button>
    </aside>
  );
}
