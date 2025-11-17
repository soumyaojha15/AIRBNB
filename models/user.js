const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    firstname: {
        type: String,
        require: [true, 'First name is required']
    },
    lastname: String,
    email: {
        type: String,
        require: [true, 'Email is required'],
        unique: true
    },
    password: {
        type: String,
        require: [true, 'Password is required']
    },
    userType: {
        type: String,
        enum: ['guest', 'host'],
        default: 'guest'
    },
    favourite: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Home' }]
});




module.exports = mongoose.model('User', userSchema);