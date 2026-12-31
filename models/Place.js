const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  history: { type: String, required: true },
  timing: { type: String, required: true },
  ticket: { type: Number, required: true },
  image: { type: String }
});

module.exports = mongoose.model("Place", placeSchema);