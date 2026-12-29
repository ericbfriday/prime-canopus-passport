var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var bcrypt = require('bcrypt');

var SALT_WORK_FACTOR = 12;

var UserSchema = new Schema({
    username: { type: String, require: true, index: { unique: true } },
    password: { type: String, require: true },
    shelfItems: [{url: String , description: String }]
});

UserSchema.pre('save', async function () {

    // this is going to be the user we are about to save
    var user = this;

    if (!user.isModified('password')) {
        return;
    }

    // hash takes the field we want to hash and the salt rounds
    // if we logged user.password here
    user.password = await bcrypt.hash(user.password, SALT_WORK_FACTOR);
});

// candidatePassword is password entered by user trying to login
UserSchema.methods.comparePassword = function(candidatePassword, callback) {

    // this is the current user object
    var user = this;

    bcrypt.compare(candidatePassword, user.password, function(err, isMatch) {
        
        if (err) {
            callback(err);
        }
        
        callback(null, isMatch)
    })
}

module.exports = mongoose.model('User', UserSchema);