import React, { useState } from 'react';
import { habitsApi } from '../api';
import toast from 'react-hot-toast';

const TODAY = new Date().toISOString().slice(0, 10);

function getLast21Days() {
  const days = [];
  for (let i = 20; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

const DAYS = getLast21Days();

function HexCell({ date, completed, color, onToggle }) {
  const isToday = date === TODAY;
  const label = new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  });

  return (
    <div
      className={`grid-cell ${completed ? 'completed' : ''} ${isToday ? 'today-cell' : ''}`}
      onClick={() => onToggle(date)}
      style={completed ? { background: color, borderColor: color } : { borderColor: isToday ? color : undefined }}
      title={`${label}${completed ? ' ✓' : ''}`}
    >
      <span className="tooltip">{label}{completed ? ' ✓' : ''}</span>
      {isToday && <span className="today-dot" />}
    </div>
  );
}

function HabitRow({ habit, onToggle, onEdit, onDelete, onViewStats }) {
  const [expanded, setExpanded] = useState(false);
  const completedToday = habit.completions?.some((c) => c.date === TODAY && c.completed);

  const getCompletion = (date) => {
    const c = habit.completions?.find((c) => c.date === date);
    return c ? c.completed : false;
  };

  const completionRate = Math.round(
    (DAYS.filter((d) => getCompletion(d)).length / DAYS.length) * 100
  );

  return (
    <div className={`habit-row card ${completedToday ? 'habit-done' : ''}`}>
      {/* Color strip */}
      <div className="habit-strip" style={{ background: habit.color }} />

      <div className="habit-inner">
        {/* Top row */}
        <div className="habit-top">
          <div className="habit-identity" onClick={() => setExpanded((e) => !e)}>
            <span className="habit-icon">{habit.icon}</span>
            <div>
              <div className="habit-title">{habit.title}</div>
              {habit.description && <div className="habit-desc">{habit.description}</div>}
            </div>
          </div>

          <div className="habit-meta">
            {/* Streak */}
            <div className="stat-badge" title="Current streak">
              🔥 {habit.streak}d
            </div>
            {/* Today toggle */}
            <button
              className={`check-btn ${completedToday ? 'checked' : ''}`}
              style={completedToday ? { background: habit.color, borderColor: habit.color } : {}}
              onClick={() => onToggle(habit._id, TODAY)}
              title={completedToday ? 'Mark incomplete' : 'Mark complete for today'}
            >
              {completedToday ? '✓' : '○'}
            </button>
            {/* Menu */}
            <div className="habit-menu">
              <button className="btn btn-sm" onClick={() => setExpanded((e) => !e)} title="Expand">
                {expanded ? '▲' : '▼'}
              </button>
              <button className="btn btn-sm" onClick={() => onViewStats(habit._id)} title="Stats">📊</button>
              <button className="btn btn-sm" onClick={() => onEdit(habit)} title="Edit">✏️</button>
              <button className="btn btn-sm btn-danger" onClick={() => onDelete(habit._id)} title="Delete">🗑</button>
            </div>
          </div>
        </div>

        {/* Thread grid — 21 days */}
        <div className="thread-track" onClick={() => setExpanded((e) => !e)}>
          <span className="thread-label label">21-day thread</span>
          <div className="habit-grid">
            {DAYS.map((date) => (
              <HexCell
                key={date}
                date={date}
                completed={getCompletion(date)}
                color={habit.color}
                onToggle={(d) => onToggle(habit._id, d)}
              />
            ))}
          </div>
          <span className="completion-rate" style={{ color: habit.color }}>
            {completionRate}%
          </span>
        </div>

        {/* Expanded stats */}
        {expanded && (
          <div className="habit-expanded">
            <div className="expanded-stats">
              <div className="exp-stat">
                <span className="exp-stat-val" style={{ color: habit.color }}>{habit.streak}</span>
                <span className="exp-stat-label">Current Streak</span>
              </div>
              <div className="exp-stat">
                <span className="exp-stat-val" style={{ color: habit.color }}>{habit.longestStreak}</span>
                <span className="exp-stat-label">Best Streak</span>
              </div>
              <div className="exp-stat">
                <span className="exp-stat-val" style={{ color: habit.color }}>
                  {habit.completions?.filter((c) => c.completed).length || 0}
                </span>
                <span className="exp-stat-label">Total Done</span>
              </div>
              <div className="exp-stat">
                <span className="exp-stat-val" style={{ color: habit.color }}>{completionRate}%</span>
                <span className="exp-stat-label">21-day Rate</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .habit-row {
          display: flex;
          overflow: hidden;
          transition: all 0.3s ease;
          margin-bottom: 1rem;
        }
        .habit-row.habit-done { opacity: 0.85; }
        .habit-strip { width: 4px; flex-shrink: 0; }
        .habit-inner { flex: 1; padding: 1.25rem 1.25rem 1rem; display: flex; flex-direction: column; gap: 0.85rem; }
        .habit-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
        .habit-identity {
          display: flex; align-items: center; gap: 0.75rem; cursor: pointer; flex: 1;
        }
        .habit-icon { font-size: 1.8rem; flex-shrink: 0; }
        .habit-title { font-size: 1.2rem; font-weight: 400; color: var(--text-primary); line-height: 1.2; }
        .habit-desc { font-size: 0.9rem; color: var(--text-muted); font-style: italic; }
        .habit-meta { display: flex; align-items: center; gap: 0.6rem; flex-shrink: 0; }
        .check-btn {
          width: 38px; height: 38px;
          border-radius: 50%;
          border: 2px solid var(--border);
          background: transparent;
          color: var(--text-secondary);
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.2s;
          display: flex; align-items: center; justify-content: center;
        }
        .check-btn:hover { border-color: var(--gold); color: var(--text-primary); transform: scale(1.1); }
        .check-btn.checked { color: #fff; font-size: 0.9rem; font-weight: bold; }
        .habit-menu { display: flex; gap: 0.3rem; }
        .thread-track {
          display: flex; align-items: center; gap: 0.75rem; cursor: pointer;
        }
        .thread-label { color: var(--text-muted); flex-shrink: 0; }
        .completion-rate {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          font-weight: 600;
          flex-shrink: 0;
        }
        .today-cell { box-shadow: 0 0 0 1px var(--gold); }
        .today-dot {
          position: absolute;
          bottom: -4px; left: 50%;
          transform: translateX(-50%);
          width: 3px; height: 3px;
          border-radius: 50%;
          background: var(--gold);
        }
        .habit-expanded {
          border-top: 1px solid var(--border);
          padding-top: 1rem;
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
        .expanded-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }
        .exp-stat { text-align: center; }
        .exp-stat-val { display: block; font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; line-height: 1; font-weight: 300; }
        .exp-stat-label { font-family: 'Cinzel Decorative', serif; font-size: 0.5rem; letter-spacing: 0.3em; color: var(--text-muted); text-transform: uppercase; }
        @media (max-width: 600px) {
          .habit-meta { flex-wrap: wrap; }
          .expanded-stats { grid-template-columns: repeat(2, 1fr); }
          .thread-label { display: none; }
        }
      `}</style>
    </div>
  );
}

/**
 * THREAD — The continuity component.
 * Displays the connected chain of habits over time.
 * Each habit is a thread running through the days.
 */
export default function Thread({ habits, loading, error, onToggle, onEdit, onDelete, onViewStats }) {
  const completedCount = habits.filter((h) =>
    h.completions?.some((c) => c.date === TODAY && c.completed)
  ).length;

  if (loading) return <div className="spinner" />;

  if (error) {
    return (
      <div className="error-state card" style={{ padding: '2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--danger)' }}>⚠️ {error}</p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
          Make sure the backend server is running on port 5000.
        </p>
      </div>
    );
  }

  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">🧵</span>
        <h3>No threads yet</h3>
        <p>Every great journey starts with a single habit. Ignite your first spark above.</p>
      </div>
    );
  }

  return (
    <div className="thread-component">
      {/* Progress bar for today */}
      {habits.length > 0 && (
        <div className="today-progress">
          <div className="progress-header">
            <span className="label">Today's Thread</span>
            <span className="progress-count" style={{ color: completedCount === habits.length ? 'var(--success)' : 'var(--text-secondary)' }}>
              {completedCount} / {habits.length}
              {completedCount === habits.length && habits.length > 0 && ' 🏆 Perfect day!'}
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${habits.length ? (completedCount / habits.length) * 100 : 0}%`,
                background: completedCount === habits.length ? 'var(--success)' : 'var(--gold)',
              }}
            />
          </div>
        </div>
      )}

      {/* Habit list */}
      <div className="habits-list">
        {habits.map((habit) => (
          <HabitRow
            key={habit._id}
            habit={habit}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
            onViewStats={onViewStats}
          />
        ))}
      </div>

      <style>{`
        .thread-component { display: flex; flex-direction: column; gap: 1.5rem; }
        .today-progress {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 4px;
          padding: 1.25rem 1.5rem;
        }
        .progress-header {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 0.7rem;
        }
        .progress-count { font-size: 1rem; font-weight: 400; }
        .progress-track {
          height: 4px;
          background: var(--border);
          border-radius: 2px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          border-radius: 2px;
          transition: width 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .habits-list { display: flex; flex-direction: column; }
      `}</style>
    </div>
  );
}
