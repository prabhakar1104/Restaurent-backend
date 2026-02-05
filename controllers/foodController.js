const FoodItem = require('../models/FoodItem');

// Public: Get all food items
exports.getFoods = async (req, res) => {
  try {
    const foods = await FoodItem.find().populate('category');
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin: Add new food
exports.addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const newFood = new FoodItem({
      name, description, price, category,
      image: req.file ? req.file.path : "" // Path from Multer
    });
    await newFood.save();
    res.status(201).json(newFood);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};