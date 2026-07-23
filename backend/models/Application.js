const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    student:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    drive:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Drive",
        required:true
    },
    status:{
        type:String,
        enum:[
            "Applied",
            "OA",
            "Interview",
            "HR",
            "Offer",
            "Rejected"
        ],
        default:"Applied"
    },
    appliedDate:{
        type:Date,
        default:Date.now
    },
    resume:{
        type:String,
        default:""
    },
    resumeFileName:{
        type:String,
        default:""
    }
});

module.exports = mongoose.model("Application", applicationSchema);