const User =require("../models/User")

async function findByEmail(email){
    return User.findOne({email})
}

async function findById(id) {
    return User.findById(id);
}

async function updateById(id, data) {
    return User.findByIdAndUpdate(
        id,
        { $set: data },
        { new: true, runValidators: true }
    ).select("-motPass");
}
module.exports= {
    findByEmail ,
    findById,
    updateById
}
