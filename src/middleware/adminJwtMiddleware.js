const  jwt = require('jsonwebtoken');
const adminJwtMiddleware=async(req,res,next)=>{

  try{
    console.log("TOEKN" ,token);
        if(!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }
        const decoded = jwt.verify(token, process.env.JWT_KEY);
        console.log("DECOEDE",decoded);
        req.admin=decoded;
        next();
 }

 catch(error){
     console.log("JWT ERROR:", error.message);
        return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });

    }  
  
}

module.exports=adminJwtMiddleware;

