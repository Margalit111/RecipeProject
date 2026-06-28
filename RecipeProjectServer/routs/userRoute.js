const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController'); // ייבוא אובייקט הקונטרולר המלא

// 1. שליפת כל המשתמשים
router.get('/', userController.getAllUsers);

// 2. הרשמה (הוספת משתמש חדש)
router.post('/register', userController.addUser);

// 3. התחברות (שליפת משתמש על ידי שם וסיסמה)
router.post('/login', userController.loginUser);

// 4. עדכון / הוספת מתכון למערך האהובים
router.put('/favorites', userController.addRecipeToLiked);

// 5. שליפת שמות המתכונים שהלקוח אוהב בלבד (לפי ה-ID של המשתמש ב-URL)
router.get('/favorites/names/:id', userController.getLikedRecipes);

module.exports = router;