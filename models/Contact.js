const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  number: { type: String, required: true, unique: true }
});

module.exports = mongoose.model('Contact', contactSchema);