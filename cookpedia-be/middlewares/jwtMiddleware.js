const jwt=require('jsonwebtoken');
 const jwtMiddleware=(req,res,next)=>{
  const token=req.headers["authorization"].split(' ')[1];
  console.log(token);
  
  if(token){
  
    try {
       const jwtResponse=jwt.verify(token,process.env.JWT_PWD);
       console.log(jwtResponse.userId)
       req.userId=jwtResponse.userId;
       console.log(req.userId);
       
       next();
    } catch (error) {
      res.status(401).json("Authorization failed ,please login !!")
    }
  }else{
    res.status(401).json("authorization failed, token missing")
  }
}

module.exports=jwtMiddleware;