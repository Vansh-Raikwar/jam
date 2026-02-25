import React, { useState } from 'react';
import { useTheme } from './context/ThemeContext';
import { useHabits } from './hooks/useHabits';
import Lantern from './components/Lantern';
import Spark from './components/Spark';
import Thread from './components/Thread';
import StatsModal from './components/StatsModal';
import toast from 'react-hot-toast';

export default function App() {
  const { theme } = useTheme();
  const { habits, loading, error, createHabit, updateHabit, deleteHabit, toggleHabit } = useHabits();

  const [sparkOpen, setSparkOpen] = useState(false);   // Create modal
  const [editHabit, setEditHabit] = useState(null);    // Edit modal
  const [statsHabitId, setStatsHabitId] = useState(null); // Stats modal

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  const handleSave = async (formData) => {
    if (editHabit) {
      await updateHabit(editHabit._id, formData);
    } else {
      await createHabit(formData);
    }
    setEditHabit(null);
  };

  const handleEdit = (habit) => {
    setEditHabit(habit);
    setSparkOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to extinguish this habit?')) {
      await deleteHabit(id);
    }
  };

  const handleToggle = async (id, date) => {
    const updated = await toggleHabit(id, date);
    if (updated) {
      const isToday = date === new Date().toISOString().slice(0, 10);
      const wasCompleted = updated.completions.find((c) => c.date === date)?.completed;
      if (isToday && wasCompleted) {
        toast.success(`🔥 Streak: ${updated.streak} day${updated.streak !== 1 ? 's' : ''}!`);
      }
    }
  };

  const closeModals = () => {
    setSparkOpen(false);
    setEditHabit(null);
  };

  return (
    <div className="app-layout" data-theme={theme}>
      {/* ── NAVBAR ─────────────────────────────── */}
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Habit Tracker</h1>
          <span className="brand-sub">Spark · Thread · Lantern</span>
        </div>
        <div className="navbar-actions">
          <span style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: '0.55rem',
            letterSpacing: '0.3em',
            color: 'var(--text-muted)',
          }}>
            {today}
          </span>
          {/* 🏮 LANTERN — theme toggle */}
          <Lantern />
        </div>
      </nav>

      {/* ── MAIN ───────────────────────────────── */}
      <main className="main-content">
        {/* Page header */}
        <div className="section-header" style={{ marginBottom: '0.5rem' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-primary)' }}>
              Your Habits
            </h2>
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '0.25rem' }}>
              {habits.length === 0
                ? 'Begin with a spark — each day a new thread.'
                : `${habits.length} habit${habits.length !== 1 ? 's' : ''} in your thread`}
            </p>
          </div>
          {/* ⚡ SPARK — open create modal */}
          <button
            className="btn btn-primary"
            onClick={() => { setEditHabit(null); setSparkOpen(true); }}
            style={{ fontSize: '1rem', gap: '0.5rem' }}
          >
            ⚡ New Spark
          </button>
        </div>

        <div className="divider" />

        {/* 🧵 THREAD — habit list */}
        <Thread
          habits={habits}
          loading={loading}
          error={error}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onViewStats={setStatsHabitId}
        />
      </main>

      {/* ── MODALS ─────────────────────────────── */}
      {/* Spark create/edit modal */}
      {sparkOpen && (
        <Spark
          onSave={handleSave}
          onClose={closeModals}
          editHabit={editHabit}
        />
      )}

      {/* Stats modal */}
      {statsHabitId && (
        <StatsModal
          habitId={statsHabitId}
          onClose={() => setStatsHabitId(null)}
        />
      )}

      {/* Philosophy footer */}
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        borderTop: '1px solid var(--border)',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
        fontStyle: 'italic',
      }}>
        <span style={{ color: 'var(--accent)' }}>Spark</span> the intention ·{' '}
        <span style={{ color: 'var(--text-secondary)' }}>Thread</span> the days ·{' '}
        <span style={{ color: 'var(--gold)' }}>Lantern</span> the way
      </footer>
    </div>
  );
}
