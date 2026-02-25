import React, { useState, useEffect } from 'react';

const COLORS = ['#c8602a', '#d4a853', '#4a7c59', '#5b7fa6', '#8e5ea2', '#c0564b'];
const ICONS = ['🔥', '💧', '📚', '🏃', '🧘', '✍️', '🎯', '💪', '🌿', '⚡', '🎵', '🌙'];

const DEFAULT_FORM = {
  title: '',
  description: '',
  color: '#c8602a',
  icon: '🔥',
  frequency: 'daily',
};

/**
 * SPARK — The "ignition" component.
 * Opens as a modal for creating or editing a habit.
 * Every habit starts with a spark.
 */
export default function Spark({ onSave, onClose, editHabit = null }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const isEditing = !!editHabit;

  useEffect(() => {
    if (editHabit) {
      setForm({
        title: editHabit.title || '',
        description: editHabit.description || '',
        color: editHabit.color || '#c8602a',
        icon: editHabit.icon || '🔥',
        frequency: editHabit.frequency || 'daily',
      });
    } else {
      setForm(DEFAULT_FORM);
    }
  }, [editHabit]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* Header */}
        <div className="modal-header">
          <h2>
            <span style={{ marginRight: '0.5rem' }}>⚡</span>
            {isEditing ? 'Reshape the Spark' : 'Ignite a Spark'}
          </h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="spark-form">
          {/* Icon picker */}
          <div className="form-group">
            <label>Choose an Icon</label>
            <div className="icon-picker">
              {ICONS.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  className={`icon-btn ${form.icon === icon ? 'selected' : ''}`}
                  onClick={() => setForm((p) => ({ ...p, icon }))}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="form-group">
            <label>Habit Name *</label>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              <span style={{ fontSize: '1.6rem' }}>{form.icon}</span>
              <input
                className="form-input"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Morning meditation..."
                required
                autoFocus
                maxLength={100}
              />
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description (optional)</label>
            <textarea
              className="form-textarea"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Why does this habit matter to you?"
              maxLength={300}
              rows={2}
            />
          </div>

          {/* Color */}
          <div className="form-group">
            <label>Color</label>
            <div className="color-picker">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch ${form.color === c ? 'selected' : ''}`}
                  style={{ background: c }}
                  onClick={() => setForm((p) => ({ ...p, color: c }))}
                />
              ))}
            </div>
          </div>

          {/* Frequency */}
          <div className="form-group">
            <label>Frequency</label>
            <select className="form-select" name="frequency" value={form.frequency} onChange={handleChange}>
              <option value="daily">Every day</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>

          {/* Preview */}
          <div className="spark-preview" style={{ borderLeft: `3px solid ${form.color}` }}>
            <span className="preview-icon">{form.icon}</span>
            <div>
              <div className="preview-title">{form.title || 'Your habit name…'}</div>
              {form.description && <div className="preview-desc">{form.description}</div>}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving || !form.title.trim()}
            >
              {saving ? 'Saving…' : isEditing ? '✓ Update Habit' : '⚡ Ignite'}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .spark-form { display: flex; flex-direction: column; gap: 1.4rem; }
        .icon-picker { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .icon-btn {
          width: 42px; height: 42px;
          font-size: 1.3rem;
          background: var(--bg-input);
          border: 1px solid var(--border);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex; align-items: center; justify-content: center;
        }
        .icon-btn:hover { border-color: var(--gold); transform: scale(1.1); }
        .icon-btn.selected {
          border-color: var(--gold);
          background: var(--bg-card-hover);
          transform: scale(1.1);
          box-shadow: 0 0 0 2px var(--gold);
        }
        .spark-preview {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.2rem;
          background: var(--bg-secondary);
          border-radius: 4px;
          border-left-width: 3px;
          border-left-style: solid;
        }
        .preview-icon { font-size: 1.8rem; }
        .preview-title { font-size: 1.1rem; color: var(--text-primary); font-weight: 400; }
        .preview-desc { font-size: 0.9rem; color: var(--text-muted); font-style: italic; }
      `}</style>
    </div>
  );
}
