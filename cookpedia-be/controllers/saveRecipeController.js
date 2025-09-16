const saveRecipes=require('../models/saveRecipeModel')

exports.addToSaveRecipeController=async(req,res)=>{
  const {id}=req.params;
  const userId=req.userId;
  const {name,image}=req.body;
  try {
    const existingRecipe=await saveRecipes.findOne({recipeId:id,userId:userId});
    if(existingRecipe){
      res.status(406).json('Selected recipe already exist in your Collection')
    }else{
      const newRecipe=new saveRecipes({
        recipeId:id,name,image,userId
      })
      await newRecipe.save();
      res.status(201).json(newRecipe);
    }
  } catch (error) {
    res.status(401).json(error);
  }
}

exports.getUserSavedRecipesController=async(req,res)=>{
  const userId=req.userId;
  try {
    const userSavedRecipes=await saveRecipes.find({userId:userId})
    res.status(200).json(userSavedRecipes)
  } catch (error) {
    res.status(401).json(error)
  }
}

exports.removeSaveRecipeController=async(req,res)=>{
  const {id}=req.params;
  try {
    const removedRecipe=await saveRecipes.findByIdAndDelete({_id:id});
    res.status(200).json(removedRecipe);
  } catch (error) {
     res.status(401).json(error);
  }
}