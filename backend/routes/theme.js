const express = require('express');
const router = express.Router();
const Theme = require('../models/Theme');

// GET current theme
router.get('/', async (req, res) => {
  try {
    let theme = await Theme.findOne({ userId: 'default' });
    if (!theme) {
      theme = await Theme.create({ userId: 'default', mode: 'dark' });
    }
    res.json(theme);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH toggle theme (Lantern click)
router.patch('/toggle', async (req, res) => {
  try {
    let theme = await Theme.findOne({ userId: 'default' });
    if (!theme) {
      theme = new Theme({ userId: 'default', mode: 'dark' });
    }
    theme.mode = theme.mode === 'dark' ? 'light' : 'dark';
    await theme.save();
    res.json(theme);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
