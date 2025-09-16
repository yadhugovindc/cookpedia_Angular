const recipes = require('../models/recipeModel');
const recipe=require('../models/recipeModel');

exports.getAllRecipesController=async(req,res)=>{
  console.log('inside getallRecipes')
  const result=await recipe.find()
  res.status(200).json(result)
}

exports.getRecipesController=async(req,res)=>{
  console.log("Inside get recipe controller");
  const {id}=req.params;
  console.log(id);
  try {
    const recipes=await recipe.findById(id);
    res.status(200).json(recipes)
  } catch (error) {
    res.status(401).json(error);
  }
  
}

exports.relatedRecipe=async(req,res)=>{
  const cuisineType=req.query.cuisine;
  console.log("cuisine type",cuisineType);
  try {
    const relatedRecipe=await recipe.find({cuisine:cuisineType});
    res.status(200).json(relatedRecipe);
    
  } catch (error) {
    res.status(401).json(error)
  }
}