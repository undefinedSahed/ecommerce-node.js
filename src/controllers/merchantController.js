const Merchant = require('../models/storeModel');
const User = require('../models/userModel')

const becomeMerchant = async (req, res) => {

    const { storename, officialemail, officialmobile, storeaddress, products, owner } = req.body;
    
    if (!storename ||!officialemail ||!officialmobile ||!storeaddress ||!products ||!owner) {
        return res.status(400).json({ error: "storename officialemail, officialmobile, storeaddress, products and owner fields are required" });
    };

    const merchant = new Merchant({
        storename,
        officialemail,
        officialmobile,
        storeaddress,
        products,
        owner
    });

    const savedMerchant = await merchant.save();

    res.status(200).json({
        success: "You have become a merchant successfully",
        merchant: savedMerchant
    });

    const updateUserRole = await User.findByIdAndUpdate(
        {_id: owner},
        {role: "merchant"},
        {new: true}
    );
}


module.exports = becomeMerchant;