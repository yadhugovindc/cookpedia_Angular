const express=require('express');
const recipeController=require('../controllers/recipeController');
const testimonyController=require('../controllers/testimonyController');
const userController=require('../controllers/userController');
const jwtMiddleware=require('../middlewares/jwtMiddleware');
const downloadRecipesController = require('../controllers/downloadRecipeController')
const saveRecipeController=require('../controllers/saveRecipeController')
const router=new express.Router();


router.get('/all-recipes',recipeController.getAllRecipesController);
router.post('/add-testimony',testimonyController.addTestimonyController);

router.post('/register',userController.addUserController);
router.post('/login',userController.loginUserController);

router.get('/recipe/:id/view',jwtMiddleware,recipeController.getRecipesController);

router.get('/related-recipe',jwtMiddleware,recipeController.relatedRecipe)
//download recipe
router.post('/recipe/:id/download',jwtMiddleware,downloadRecipesController.addToDownloadRecipeController)

router.post('/recipe/:id/save',jwtMiddleware,saveRecipeController.addToSaveRecipeController)

router.get('/get-saved-recipes',jwtMiddleware,saveRecipeController.getUserSavedRecipesController)

router.delete('/recipe/:id/remove',jwtMiddleware,saveRecipeController.removeSaveRecipeController)
//upload profile pic
router.post('/user/edit',jwtMiddleware,userController.editUserController)

module.exports=router;