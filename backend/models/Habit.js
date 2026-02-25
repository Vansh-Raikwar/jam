const mongoose = require('mongoose');

const completionSchema = new mongoose.Schema({
  date: { type: String, required: true }, // ISO date string YYYY-MM-DD
  completed: { type: Boolean, default: false },
});

const habitSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, trim: true, maxlength: 300, default: '' },
    color: {
      type: String,
      default: '#c8602a',
      enum: ['#c8602a', '#d4a853', '#4a7c59', '#5b7fa6', '#8e5ea2', '#c0564b'],
    },
    icon: { type: String, default: '🔥' },
    frequency: {
      type: String,
      enum: ['daily', 'weekly'],
      default: 'daily',
    },
    targetDays: {
      type: [String], // ['Mon','Tue',...] for weekly; empty array means all days for daily
      default: [],
    },
    completions: [completionSchema],
    streak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    archived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Virtual: today's completion status
habitSchema.virtual('completedToday').get(function () {
  const today = new Date().toISOString().slice(0, 10);
  return this.completions.some((c) => c.date === today && c.completed);
});

// Method: recalculate streak
habitSchema.methods.recalculateStreak = function () {
  const sorted = this.completions
    .filter((c) => c.completed)
    .map((c) => c.date)
    .sort()
    .reverse();

  if (sorted.length === 0) { this.streak = 0; return; }

  let streak = 0;
  let current = new Date();
  current.setHours(0, 0, 0, 0);

  for (const dateStr of sorted) {
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    const diff = Math.round((current - d) / (1000 * 60 * 60 * 24));
    if (diff === 0 || diff === 1) {
      streak++;
      current = d;
    } else {
      break;
    }
  }

  this.streak = streak;
  if (streak > this.longestStreak) this.longestStreak = streak;
};

habitSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Habit', habitSchema);
