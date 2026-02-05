const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const FoodItem = require('../models/FoodItem');
const { addFood, getFoods } = require('../controllers/foodController');
const { protectAdmin } = require('../middleware/authMiddleware'); // Your middleware
const { adminLogin } = require('../controllers/adminController');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const Contact = require('../models/Contact');
const { deleteCategory } = require('../controllers/adminController');




router.get('/contacts', async (req, res) => {
  const contacts = await Contact.find();
  res.json({ contacts });
});

router.post('/contacts/add', protectAdmin, async (req, res) => {
  const { number } = req.body;
  if (!number) return res.status(400).json({ message: "Number required" });
  const exists = await Contact.findOne({ number });
  if (exists) return res.status(400).json({ message: "Number already exists" });
  const contact = await Contact.create({ number });
  res.json(contact);
});

router.delete('/contacts/:id', protectAdmin, async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact deleted" });
});

router.get('/categories', async (req, res) => {
    const categories = await Category.find();
    res.json(categories);
});

router.post('/categories/add', protectAdmin, async (req, res) => {
    const newCat = new Category({ name: req.body.name });
    await newCat.save();
    res.json(newCat);
});

router.post('/add', protectAdmin, upload.single('image'), async (req, res) => {
    const newFood = new (require('../models/FoodItem'))({
        ...req.body,
        image: req.file ? req.file.path : "" 
    });
    await newFood.save();
    res.json(newFood);
});


router.delete('/categories/:id', deleteCategory);


// Update a food item (edit)
router.put('/:id', protectAdmin, upload.single('image'), async (req, res) => {
  try {
    const updateData = { ...req.body };

    // If a new image is uploaded, add it to the update data
    if (req.file) {
      updateData.image = req.file.path;
    }

    const updated = await FoodItem.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Item not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.delete('/:id', protectAdmin, async (req, res) => {
  await FoodItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
});

// ...existing code...

// Update a food item (edit)
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    const updated = await FoodItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Item not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Public Route
router.get('/', getFoods);

// Admin Login Route
router.post('/login', adminLogin);

// PROTECTED ROUTES (Only admin can access these)
router.post('/add', protectAdmin, upload.single('image'), addFood);

module.exports = router;