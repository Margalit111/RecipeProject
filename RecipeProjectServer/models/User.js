const mongoose = require('mongoose');

// הגדרת הסכמה (התבנית) של המשתמש
const userSchema = new mongoose.Schema({
  username: { type: String, required: true }, // שם משתמש (חובה)
  password: { type: String, required: true }, // סיסמה (חובה)
  address: { type: String },                  // כתובת
  phone: { type: String },                    // טלפון
  isAdmin: { type: Boolean, default: false }, // האם מדובר במנהל (ברירת מחדל: לא)
  likedRecipes: [{ type: String }]            // מערך שהלקוח אוהב (נשמור שם שמות של מאכלים)
});

// יצירת המודל וקישורו ל-Collection האמיתי במונגו (UsersCollection)
const User = mongoose.model('User', userSchema, 'UsersCollection');

// ייצוא המודל כדי שהקונטרולרים יוכלו להשתמש בו
module.exports = User;