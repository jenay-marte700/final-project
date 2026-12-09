const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    songTitle: String,
    artist: String,
    album: String,
    genre: String,
    mood: String,
    reason: String,
});

module.exports = mongoose.model('Entry', schema, 'entries');