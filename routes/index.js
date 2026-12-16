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


module.exports = router;
