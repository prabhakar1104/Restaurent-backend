require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const foodRoutes = require('./routes/foodRoutes');
const Category = require('./models/Category');
const FoodItem = require('./models/FoodItem');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); // Make uploads folder public

// Routes
app.use('/api/foods', foodRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


  const seedData = async () => {
  const count = await Category.countDocuments();
  if (count === 0) {
    const cat = await Category.create({ name: "Burgers" });
    await FoodItem.create({
      name: "Classic Cheese Burger",
      price: 12,
      description: "Juicy beef patty with melted cheddar",
      category: cat._id,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500"
    });
    await FoodItem.create({
      name: "Crispy Chicken Burger",
      price: 10,
      description: "Deep fried chicken breast with spicy mayo",
      category: cat._id,
      image: "https://images.unsplash.com/photo-1525059696034-476775a7485d?q=80&w=500"
    });
    console.log("✅ Dummy data seeded successfully!");
  }
};
seedData();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));