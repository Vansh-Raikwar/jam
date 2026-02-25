const mongoose = require('mongoose');

const themeSchema = new mongoose.Schema(
  {
    userId: { type: String, default: 'default' }, // single-user app
    mode: { type: String, enum: ['dark', 'light'], default: 'dark' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Theme', themeSchema);
