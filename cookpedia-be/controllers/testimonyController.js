const testimonials=require('../models/testimonyModel');


exports.addTestimonyController=async(req,res)=>{
  console.log("insode add testimony contriller"); 
  const {name,email,message}=req.body;
  console.log(name,email,message);
  try {
    const newTestimony=new testimonials({
      name,email,message
    });
    await newTestimony.save();
    res.status(201).json(newTestimony)
  } catch (error) {
    res.status(401).json(error)
  }
  
}