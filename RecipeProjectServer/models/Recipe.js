const mongoose = require('mongoose');

// הגדרת תת-סכמה עבור רכיב בודד (כל רכיב מכיל שם וכמות)
const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true },   // שם הרכיב
  amount: { type: String, required: true }  // כמות
}, { _id: false }); // _id: false אומר שאנחנו לא צריכים ש-MongoDB מייצר ID לכל רכיב בנפרד

// הגדרת הסכמה המרכזית של המתכון
const recipeSchema = new mongoose.Schema({
  recipeName: { type: String, required: true }, // שם מתכון
  imageDescription: { type: String },           // תיאור תמונה
  difficulty: { type: String, enum: ['קל', 'בינוני', 'קשה'] }, // רמה (מוגבלת רק לאופציות האלו)
  durationMinutes: { type: Number },            // משך זמן בדקות
  type: { type: String, enum: ['חלבי', 'בשרי', 'פרווה'] },     // סוג
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // קוד מי שהכניס, מקושר למודל User
  ingredients: [ingredientSchema]               // מערך של רכיבים (משתמש בתת-הסכמה שיצרנו למעלה)
});

// יצירת המודל וקישורו ל-Collection האמיתי במונגו (RecipesCollection)
const Recipe = mongoose.model('Recipe', recipeSchema, 'RecipesCollection');

module.exports = Recipe;