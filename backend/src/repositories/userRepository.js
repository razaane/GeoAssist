const User = require("../models/User");

async function findByEmail(email) {
    const user = await User.findOne({ email });
    return user;
}

async function findById(id) {
    const user = await User.findById(id);
    return user;
}

async function updateById(id, data) {
    const user = await User.findByIdAndUpdate(
        id,
        { $set: data },
        { new: true, runValidators: true }
    ).select("-motPass");

    return user;
}

module.exports = {
    findByEmail,
    findById,
    updateById
};