const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');

// GET all habits
router.get('/', async (req, res) => {
  try {
    const { archived } = req.query;
    const filter = { archived: archived === 'true' };
    const habits = await Habit.find(filter).sort({ createdAt: -1 });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single habit
router.get('/:id', async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create habit
router.post('/', async (req, res) => {
  try {
    const { title, description, color, icon, frequency, targetDays } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    const habit = new Habit({ title, description, color, icon, frequency, targetDays });
    await habit.save();
    res.status(201).json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update habit
router.put('/:id', async (req, res) => {
  try {
    const { title, description, color, icon, frequency, targetDays, archived } = req.body;
    const habit = await Habit.findByIdAndUpdate(
      req.params.id,
      { title, description, color, icon, frequency, targetDays, archived },
      { new: true, runValidators: true }
    );
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE habit
router.delete('/:id', async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json({ message: 'Habit deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH toggle completion for a specific date
router.patch('/:id/toggle', async (req, res) => {
  try {
    const { date } = req.body; // YYYY-MM-DD
    if (!date) return res.status(400).json({ error: 'Date is required' });

    const habit = await Habit.findById(req.params.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });

    const existing = habit.completions.find((c) => c.date === date);
    if (existing) {
      existing.completed = !existing.completed;
    } else {
      habit.completions.push({ date, completed: true });
    }

    habit.recalculateStreak();
    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET habit stats (last 30 days completion data)
router.get('/:id/stats', async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });

    const today = new Date();
    const last30 = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const completion = habit.completions.find((c) => c.date === dateStr);
      last30.push({ date: dateStr, completed: completion ? completion.completed : false });
    }

    res.json({
      habit: { _id: habit._id, title: habit.title, color: habit.color, icon: habit.icon },
      streak: habit.streak,
      longestStreak: habit.longestStreak,
      last30,
      totalCompletions: habit.completions.filter((c) => c.completed).length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
