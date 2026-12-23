const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    fee: { type: String, required: true },
    description: { type: String, required: true },
    pages: { type: Number, required: true },
    duration: { type: String, required: true },
    totalSalary: { type: String, required: true },
    advanceSalary: { type: String, required: true },
    advanceNote: { type: String, default: 'ADVANCE SALARY IN 10-15 MINUTES' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', ProjectSchema);
