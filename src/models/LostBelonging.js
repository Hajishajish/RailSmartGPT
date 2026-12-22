const mongoose = require("mongoose");

const lostBelongingSchema = new mongoose.Schema({
  caseId: {
    type: String,
    required: true,
    unique: true
  },
  passengerId: {
    type: String,
    required: true
  },
  itemName: {
    type: String,
    required: true
  },
  brand: String,
  model: String,
  color: String,
  description: String,
  location: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ["lost", "found"],
    required: true
  },
  suspectedTheft: {
    type: Boolean,
    default: false
  },
  contact: String,
  status: {
    type: String,
    enum: ["open", "returned", "resolved", "closed"],
    default: "open"
  }
}, {
  timestamps: true,
  collection: "lost_belongings"
});

module.exports = mongoose.model(
  "LostBelonging",
  lostBelongingSchema
);