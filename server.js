require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const User = require("./models/User");
const Place = require("./models/Place");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Connected to MongoDB Atlas"))
.catch((err) => console.log("Connection error:", err.message));

// 1. User Register
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(201).json({ message: "User saved successfully" });
 } catch(error){
  if(error.code === 11000){
    return res.status(400).json({ message: "This email is already registered, please Login." });
  }
  return res.status(500).json({ message: error.message });
}
});

// 2. Add Place
app.post("/api/places", async (req, res) => {
  try {
    const newPlace = new Place(req.body);
    await newPlace.save();
    res.status(201).json({ message: "Place saved", place: newPlace });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Get All Places
app.get("/api/places", async (req, res) => {
  try {
    const places = await Place.find();
    res.json(places);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 4. Get Places By City
app.get("/api/places/city/:city", async (req, res) => {
  try {
    const places = await Place.find({ city: req.params.city });
    res.json(places);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});