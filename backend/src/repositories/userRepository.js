const User =require("../models/User")

async function findByEmail(email){
    return User.findOne({email})
}

module.exports= {
    findByEmail,
    
}
