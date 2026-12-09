const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    name: String,
    className: String,
    imageUrl: String,
});

module.exports = mongoose.model('items', schema);