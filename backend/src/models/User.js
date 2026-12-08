const mongoose = require("mongoose")
const { emit } = require("../app")

const userSchema = new mongoose.Schema(
    {
        name :{
            type :String,
            required:true,
        },
        email:{
            type :String,
            required:true,
            unique : true
        },
        motPass:{
            type:String,
            required:true,
        },
        role:{
            type:String,
            enum:["client", "technicien"],
            required :true,
        },
        disponible: {
            type: Boolean,
            default: false
        },
        location:{
            type:{
                type:String,
                enum:["point"]
            },
            cordinates:{
                type :[String],
            },
        },
        positionMajLe:{
            type:Date,
        }
    },
    {
        timestamps :true
    }
)
module.exports =mongoose.model("User",userSchema)