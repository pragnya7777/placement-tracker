const mongoose = require("mongoose");

const driveSchema = new mongoose.Schema({
    company:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Company",
        required:true
    },
    role:{
        type:String,
        required:true
    },
    package:{
        type:Number
    },
    location:{
        type:String
    },
    deadline:{
        type:Date,
        required:true
    },
    eligibility:{
        type:String
    },
    description:{
        type:String
    },
    requiresResume:{
        type:Boolean,
        default:false
    }
});

module.exports = mongoose.model("Drive", driveSchema);