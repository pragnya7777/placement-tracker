const mongoose=require("mongoose");
async function connectDB(){
  try{
    await mongoose.connect("mongodb://localhost:27017/placementTracker");
    console.log("MongoDB Connected");
  }catch(err){
    console.log("MongoDB error",err);
  }
}
module.exports=connectDB;