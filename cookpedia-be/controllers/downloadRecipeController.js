const downloadRecipes = require("../models/downloadModel");

exports.addToDownloadRecipeController = async (req, res) => {
  const { id } = req.params;
  const userId=req.userId;

  const { name, image, cuisine } = req.body;
  console.log(id, userId, name, image,cuisine);
  try {
    const existingRecipe = await downloadRecipes.findOne({ recipeId: id });
    if (existingRecipe) {
      //we only need to uodate count bty_ +1
      existingRecipe.count += 1;
      await existingRecipe.save();
      res.status(201).json(existingRecipe)
    } else {
      const newRecipe = new downloadRecipes({
        recipeId: id,
        recipeName: name,
        recipeCuisine: cuisine,
        count: 1,
        userId: userId,
        recipeImage: image,
      });
      await newRecipe.save();
      res.status(201).json(newRecipe)
    }
  } catch (error) {
    console.error('Download error:', error);

    return res.status(500).json({
      message: 'An error occurred while adding to download list.',
      error: error.message,
    });
  }
};
