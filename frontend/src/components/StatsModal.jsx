import React, { useEffect, useState } from 'react';
import { habitsApi } from '../api';

export default function StatsModal({ habitId, onClose }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    habitsApi.stats(habitId).then((res) => {
      setStats(res.data);
      setLoading(false);
    });
  }, [habitId]);

  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="modal-box" style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '2rem auto' }} />
        </div>
      </div>
    );
  }

  const { habit, streak, longestStreak, last30, totalCompletions } = stats;
  const completedDays = last30.filter((d) => d.completed).length;
  const rate = Math.round((completedDays / 30) * 100);

  // Group last30 by week rows (6 rows × 5 days)
  const weeks = [];
  for (let i = 0; i < last30.length; i += 7) {
    weeks.push(last30.slice(i, i + 7));
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>{habit.icon}</span>
            <span>{habit.title}</span>
          </h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Big stats */}
        <div className="stats-grid">
          {[
            { val: streak, label: 'Current Streak', suffix: 'd' },
            { val: longestStreak, label: 'Best Streak', suffix: 'd' },
            { val: totalCompletions, label: 'Total Done', suffix: '' },
            { val: rate + '%', label: '30-day Rate', suffix: '' },
          ].map(({ val, label, suffix }) => (
            <div key={label} className="big-stat">
              <span className="big-stat-val" style={{ color: habit.color }}>
                {val}{suffix}
              </span>
              <span className="big-stat-label label">{label}</span>
            </div>
          ))}
        </div>

        <div className="divider" />

        {/* 30-day calendar heatmap */}
        <p className="label" style={{ marginBottom: '0.8rem', color: 'var(--text-muted)' }}>
          Last 30 Days
        </p>
        <div className="heatmap">
          {last30.map(({ date, completed }) => {
            const d = new Date(date + 'T00:00:00');
            const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            return (
              <div
                key={date}
                className="heat-cell"
                style={completed ? { background: habit.color, borderColor: habit.color } : {}}
                title={`${label}${completed ? ' ✓' : ''}`}
              />
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
          <button className="btn btn-gold" onClick={onClose}>Close</button>
        </div>
      </div>

      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .big-stat { text-align: center; }
        .big-stat-val {
          display: block;
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.8rem;
          font-weight: 300;
          line-height: 1;
          margin-bottom: 0.4rem;
        }
        .big-stat-label { color: var(--text-muted); }
        .heatmap {
          display: grid;
          grid-template-columns: repeat(15, 1fr);
          gap: 4px;
        }
        .heat-cell {
          aspect-ratio: 1;
          border-radius: 2px;
          background: var(--border);
          border: 1px solid transparent;
          transition: transform 0.15s;
          cursor: default;
        }
        .heat-cell:hover { transform: scale(1.3); }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .heatmap { grid-template-columns: repeat(10, 1fr); }
        }
      `}</style>
    </div>
  );
}
