const mongoose = require('mongoose');

const searchSchema = new mongoose.Schema({
  uploadedImage: {
    type: String,
    required: true
  },
  searchType: {
    type: String,
    enum: ['upload', 'url'],
    required: true
  },
  resultsCount: {
    type: Number,
    default: 0
  },
  topResult: {
    productId: mongoose.Schema.Types.ObjectId,
    similarity: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Search', searchSchema);