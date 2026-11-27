// models/character.js
// Mongoose schema for a Resident Evil character

const mongoose = require("mongoose");

const characterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  game: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
});

const Character = mongoose.model("Character", characterSchema);

module.exports = Character;

