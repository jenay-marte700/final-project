var express = require('express');
var router = express.Router();
const Entry = require('../models/Entry');

/* GET home page. */
router.get('/', function (req, res, next) {
    Entry.find()
        .then(function (data) {

            res.render('index', {
                entries: data
            });
        })
        .catch(function (error) {
            console.log(error);
            next(error);
        });

});

/* GET all entries page. */
router.get('/entries', function (req, res) {
    Entry.find()
        .then(function (data) {
            res.json(data);
        })
        .catch(function (error) {
            res.status(500).json({
                error: 'An error occurred while fetching entries.'
            });
        });
});

/* POST new entry page. */
router.post('/entries', function (req, res) {
    const newEntry = new Entry({
        songTitle: req.body.songTitle,
        artist: req.body.artist,
        genre: req.body.genre,
        mood: req.body.mood,
        reason: req.body.reason,
        youtubeUrl: req.body.youtubeUrl
    });

    if (!newEntry.songTitle || !newEntry.artist || !newEntry.genre || !newEntry.mood || !newEntry.reason) {
        return res.status(400).json({
            error: 'All fields are required.'
        });
    }

    newEntry.save()
        .then(function (savedEntry) {
            if (req.is('application/json')) {
                return res.status(201).json(savedEntry);
            }
            res.redirect('/');

        })

        .catch(function (error) {
            res.status(500).json({
                error: 'An error occurred while saving the entry.'
            });
        });
});

/* GET media player page. */
router.get('/player', function (req, res, next) {
    Entry.find({
        youtubeUrl: { $exists: true, $ne: '' }
    }).lean()
        .then(function (data) {
            res.render('player', {
                entries: data
            });
        })
        .catch(function (error) {
            console.log(error);
            next(error);
        });
});


module.exports = router;
