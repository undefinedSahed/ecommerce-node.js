const bcrypt = require('bcrypt');
const User = require('../models/userModel');
const validEmail = require('../helpers/emailValidation');
const sendEmail = require('../helpers/emailSender');
const sendEmailVerification = require('../helpers/emailVerifyTemplate');
var jwt = require('jsonwebtoken');

const createUser = async (req, res) => {
    try {
        const { firstname, lastname, email, mobile, password, city } = req.body;

        const exitingUser = await User.find({ email: email })

        if (!firstname || !lastname || !email || !mobile || !password || !city) {
            return res.status(400).json({ error: "firstname, lastname, email, mobile, password, and city are required." });
        }

        if (!validEmail(email)) {
            return res.status(400).json({ error: "Your email is not valid" });
        }

        if(exitingUser.length > 0) {
            return res.status(400).json({ error: "Your email is already in use" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstname,
            lastname,
            email,
            mobile,
            password: hashPassword,
            city
        });
 
        const savedUser = await newUser.save();
        var token = jwt.sign({ email }, 'sahed');
        sendEmail(email, sendEmailVerification(token))
        res.status(201).send({
            message: "User created successfully",
            user: savedUser,
        });

    } catch (err) {
        console.log("Error fetching when creating new user: " + err);
        res.status(500).json({error: "Error fetched when creating user"});
    }
};


module.exports = createUser;
