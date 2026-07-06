const jwt = require("jsonwebtoken");
async function authMiddleWare(req,res,next){
  try{
    const authHeader = req.headers.authorization;
    if(!authHeader){
      return res.status(401).json({
        message:"authorization header missing"
      })
    }
    if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Invalid token format"
            });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded
    next();
  }catch (err) {
    console.log(err);

    return res.status(401).json({
        message: err.message
    });
}
}
module.exports=authMiddleWare;