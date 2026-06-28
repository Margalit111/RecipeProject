const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getAllRecipes, getRecipeById, deletRecipe, addRecipe, updateRecipe } = require('../controllers/recipeController');

router.get('/', getAllRecipes);
router.get('/:id', getRecipeById);
router.delete('/:id', deletRecipe);
// upload.single('image') אומר שאנחנו מצפים לקובץ בודד שיגיע תחת השם 'image'
router.post('/', upload.single('image'), addRecipe);
router.put('/:id', updateRecipe);

// הגדרת המחסן - איפה הקבצים יישמרו ואיך ייקראו
const storage = multer.diskStorage({
destination: (req, file, cb) => {
cb(null, 'public/'); // התמונות יישמרו בתיקיית public שיש לך בשרת
},
filename: (req, file, cb) => {
// יצירת שם ייחודי לקובץ בעזרת תאריך כדי שקבצים לא ידרסו אחד את השני
cb(null, Date.now() + path.extname(file.originalname));
}
});

const upload = multer({ storage: storage });

module.exports = router;