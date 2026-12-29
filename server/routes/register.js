var router = require('express').Router();
var User = require('../models/userModel');

// route to register/create a new user
router.post('/', function (req, res) {
    console.log('in create user route', req.body);

    var newUser = new User({
        username: req.body.username,
        password: req.body.password
    });

    newUser.save().then(function() {
        console.log('new user created');
        res.sendStatus(201);
    }).catch(function(err) {
        console.log(err);
        res.sendStatus(500);
    });

});

module.exports = router;