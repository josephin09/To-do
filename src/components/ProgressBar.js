import React from 'react';

export default function ProgressBar({ completed, total }) {
  const percentage = total ? (completed / total) * 100 : 0;

  return (
    <div className="progress-bar-container">
      <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
      <div className="progress-info">{completed} / {total} tasks completed</div>
    </div>
  );
}
