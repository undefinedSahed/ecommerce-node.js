const validEmail = require('../helpers/emailValidation');
const user = require('../models/userModel');
const bcrypt = require('bcrypt')


const loginManager = async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
    }

    const exitingUser = await user.find({ email: email })


    if (!validEmail(email)) {
        return res.status(400).json({ error: "Your email is not valid" });
    }

    if (exitingUser.length > 0) {

        bcrypt.compare(password, exitingUser[0].password).then(function (result) {
            if (result) {
                res.status(200).json({
                    success: "Login sucessfully completed"
                })
            } else {
                res.status(401).json({
                    error: "Password is incorrect"
                });
            }
        });

    } else {
        res.status(401).json({ error: "User Not Found. Please register fisrt" });
    }
    
}

module.exports = loginManager;