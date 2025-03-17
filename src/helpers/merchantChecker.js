const User = require('../models/userModel')

const checkForProductUpload = async (req, res, next) => {

    // Extract user's ID and password from the Authorization header
    const authCredential = req.headers.authorization;
    const userid = authCredential?.split('@')[1];
    const hiddenpassword = authCredential?.split('@')[2];

    // Check if the user already has access
    if(!authCredential) {
        return res.status(401).json({ error: 'You are not authorized to access this endpoint.' });
    } else {

        // Validate the user and password
        const user = await User.findOne({ _id: userid });
        if(!user) {
            return res.status(401).json({ error: 'Invalid user.' });
        } else if(hiddenpassword !== "123456789") {
            return res.status(401).json({ error: 'Invalid password.' });
        } else if(user.role !== 'merchant') {
            return res.status(403).json({ error: 'You are not allowed to upload product' });
        } else {
            next();
        }
    }

}


module.exports = checkForProductUpload;