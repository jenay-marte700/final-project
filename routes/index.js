var express = require('express');
var router = express.Router();
const Entry = require('../models/Entry');

/* GET home page. */
router.get('/', function (req, res, next) {
    // Fetch all entries from the database and render the index page
    Entry.find()
        .then(function (data) {
 
            // Render the index page with the fetched entries
            res.render('index', {
                entries: data
            });
        })

        // Handle any errors that occur if the request fails
        .catch(function (error) {
            console.log(error);
            next(error);
        });

});

/* GET all entries page. */
router.get('/entries', function (req, res) {

    // Fetch all entries from mongoDB 
    Entry.find()
        .then(function (data) {
            // Return the entries as JSON response
            res.json(data);
        })

        // Handle any errors that occur if the request fails
        .catch(function (error) {
            res.status(500).json({
                error: 'An error occurred while fetching entries.'
            });
        });
});

/* POST new entry page. */
router.post('/entries', function (req, res) {

    // Create a new entry using the info from the form submissions
    const newEntry = new Entry({
        songTitle: req.body.songTitle,
        artist: req.body.artist,
        genre: req.body.genre,
        mood: req.body.mood,
        reason: req.body.reason,
        youtubeUrl: req.body.youtubeUrl
    });

    // Validate that all required fields are filled out before saving the entry to the database
    if (!newEntry.songTitle || !newEntry.artist || !newEntry.genre || !newEntry.mood || !newEntry.reason) {
        return res.status(400).json({
            error: 'All fields are required.'
        });
    }

    // Save the new entry to mongoDB 
    newEntry.save()
        .then(function (savedEntry) {

            if (req.is('application/json')) {
                return res.status(201).json(savedEntry);
            }

            //redirect to the home page after successful submission
            res.redirect('/');

        })

        // Handle any errors that occur if the request fails

        .catch(function (error) {
            res.status(500).json({
                error: 'An error occurred while saving the entry.'
            });
        });
});

/* GET media player page. */
router.get('/player', function (req, res, next) {

    //get entries that have a youtubeUrl and render the player page with those entries
    // $exists checks if it exists
    Entry.find({
        youtubeUrl: { $exists: true, $ne: '' }
    })
        .then(function (data) {

            //get the songs to player.hbs to make the media player playlist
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
