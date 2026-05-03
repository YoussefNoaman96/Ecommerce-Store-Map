const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Register a new user ---------------------------------------
const register = async(req, res) => {
    try{
        const {name, email, password} = req.body; // Destructure the request body to get name, email, and password

        // 1. check if user exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message : 'User already exists'});
        }

        // 2. hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. create new user
        const user = await User.create({
            name,
            email,
            password : hashedPassword
        })

        // await user.save(); // No need to call save() when using create() as it already saves the document to the database

        // 4. create token
        const token = jwt.sign({id : user._id} , process.env.JWT_SECRET);
        res.status(201).json({
            message: 'User created successfully',
            token,
            user :{
                id : user._id,
                name : user.name,
                email : user.email
            }
        });
    }
    catch(error){
        res.status(500).json({message : error.message});
    }
}

// Login user ---------------------------------------
const login = async(req, res) => {
    try{
        const {email, password} = req.body;

        // 1. check if user exists
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message : 'Invalid email or password'});
        }

        // 2. compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message : 'Invalid email or password'});
        }

        // 3. create token
        const token = jwt.sign({id : user._id} , process.env.JWT_SECRET);

        // 4. send response
        res.status(200).json({
            message: 'Login successful',
            token,
            user :{
                id : user._id,
                name : user.name,
                email : user.email
            }
        });
    }
    catch(error){
        res.status(500).json({message : error.message});
    }
}

module.exports = {
    register,
    login
}