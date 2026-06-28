const Recipe = require('../models/Recipe');
const fs = require('fs');
const path = require('path');
const getAllRecipes = async (req, res) => {
    try {
        // שליפת כל המשתמשים ממסד הנתונים
        const recipes = await Recipe.find({});
        res.status(200).json(recipes);
    } catch (error) {
        // אם יש שגיאה, נשלח הודעה עם קוד שגיאה 500 (שגיאת שרת)
        res.status(500).json({ message: error.message });
    }
};

const getRecipeById = async (req, res) => {
    try {
        const { id } = req.params; // קבלת ה-ID מהפרמטרים של הבקשה
        const recipe = await Recipe.findById(id);
        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' });
        }
        res.status(200).json(recipe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deletRecipe= async (req, res) => {
    // בדיקה אם המשתמש שמנסה למחוק הוא זה שהכניס את המתכון
    if(req.body.userId == req.params.id|| req.body.isAdmin  == true){
        try {
            const recipe = await Recipe.findById(req.params.id);
            if (!recipe) {
                return res.status(404).json({ message: 'Recipe not found' });
            }
            await recipe.remove();
            res.status(200).json({ message: 'Recipe deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    } else {
        res.status(403).json({ message: 'Unauthorized to delete this recipe' });
    }
};

const addRecipe = async (req, res) => {
    try {
        const { recipeName, difficulty, durationMinutes, type, userId, ingredients } = req.body;
        // כאן הקסם: לוקחים את שם הקובץ ש-Multer יצר ושומרים אותו בשדה התמונה
        const imageDescription = req.file ? req.file.filename : 'default.jpg';

        const recipe = new Recipe({
            recipeName,
            imageDescription, // נשמר ב-MongoDB כטקסט (שם הקובץ)
            difficulty,
            durationMinutes,
            type,
            userId,
            ingredients: JSON.parse(ingredients) // מכיוון שזה מגיע כטקסט בטופס מרובה חלקים
        });
        await recipe.save();
        res.status(201).json(recipe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateRecipe = async (req, res) => {
    try {
        const { id } = req.params;
        const { recipeName, imageDescription, difficulty, durationMinutes, type, ingredients } = req.body;
        const recipe = await Recipe.findByIdAndUpdate(
            id,
            { recipeName, imageDescription, difficulty, durationMinutes, type, ingredients },
            { new: true } // מחזיר את הרשומה המעודכנת
        );
        if (!recipe) {
            return res.status(404).json({ message: 'Recipe not found' });
        }
        res.status(200).json(recipe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllRecipes,
    getRecipeById,
    deletRecipe,
    addRecipe,
    updateRecipe
};