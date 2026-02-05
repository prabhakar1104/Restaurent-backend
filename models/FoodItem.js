const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  // Changed from single 'price' to two options
  halfPrice: { type: Number }, 
  fullPrice: { type: Number },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  image: { type: String }, // Image is no longer required here if logic handles it
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model('FoodItem', foodItemSchema);