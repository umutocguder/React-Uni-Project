const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    min: 4,
    max: 255,
  },
  email: {
    type: String,
    required: true,
    min: 6,
    max: 255,
  },
  city: {
    type: String,
    min: 2,
  },
  password: {
    type: String,
    required: true,
    min: 6,
    max: 1024,
  },
  posts: {
    type: Array,
    required: false,
  },
  friends: {
    type: Array,
    required: false,
  },
  friendRequests: {
    type: Array,
    required: false,
  },
  notifications: {
    type: Array,
    required: false,
  },
  imgUrl: {
    type: String,
    default: "83bb6fede372ab40d67569a6c5f0ea90.jpg",
  },
  date: {
    type: Date,
    default: Date.now,
  },
  bgUrl: {
    type: String,
    default: "35c087dbbb382b74453da882b5939a96.jpg",
  },
});

module.exports = mongoose.model("User", userSchema);
