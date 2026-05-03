const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
        minLength: 2
    },
    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true
    },
    password : {
        type : String,
        required : true,
        minlength : 6
    },  
    tokens : [
        {
            token : {   
                type : String,
                required : true
            }
        }
    ]
    },
    {
        timestamps : true
    }
);

const User = mongoose.model('User' , userSchema);

module.exports = User;