var express = require('express');
var router = express.Router();
const Entry = require('../models/Entry');

/* GET home page. */
router.get('/', function (req, res, next) {
    Entry.find().lean()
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

module.exports = router;
