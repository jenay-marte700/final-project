const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    songTitle: String,
    artist: String,
    genre: String,
    mood: String,
    reason: String,
    youtubeUrl: String
});

module.exports = mongoose.model('Entry', schema, 'entries');