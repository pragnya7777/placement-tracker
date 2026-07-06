const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    website:{
        type:String,
        trim:true
    },
    location:{
        type:String,
        trim:true
    },
    description:{
        type:String,
        trim:true
    }
});

module.exports = mongoose.model("Company",companySchema);