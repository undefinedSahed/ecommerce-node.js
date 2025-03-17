var jwt = require('jsonwebtoken');
const users = require('../models/userModel')

const emailVerification = async (req, res) => {

    const { authorization } = req.headers;
    console.log(authorization);
    var decoded = jwt.verify(authorization, 'sahed');


    const userUpdate = await users.findOneAndUpdate(
        {email: decoded.email},
        {verified: true},
        {new: true}
    )

    res.status(200).json({
        message: "Email verification successful",
        user: userUpdate
    })
}

module.exports = emailVerification;