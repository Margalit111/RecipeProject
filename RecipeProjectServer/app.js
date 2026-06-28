require('dotenv').config(); // טעינת משתני הסביבה מקובץ .env - תמיד שורה ראשונה!
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// שימי לב: ודאי שבמחשב שלך שם התיקייה הוא באמת routs עם שגיאת הכתיב הזו, 
// אם שינית ל-routes, תקני גם כאן:
const userRoute = require('./routs/userRoute');
const recipeRoute = require('./routs/recipeRoute');

const app = express(); // הגדרת האפליקציה - חייב להופיע לפני השימוש ב-app.use!

// הגדרות Middleware
app.use(cors()); // מאפשר גישה מהאנגולר
app.use(express.json()); // מאפשר לשרת להבין בקשות בפורמט JSON (מחליף את body-parser המיושן)
app.use(express.urlencoded({ extended: true })); // מאפשר קבלת נתונים מטפסים
app.use(express.static('public')); // מאפשר גישה לקבצים סטטיים (כמו תמונות)

// הגדרת הראוטים (הנתיבים)
app.use('/users', userRoute);
app.use('/recipes', recipeRoute);

// חיבור ל-MongoDB באמצעות Mongoose (התיקון של ה-OR למקרה שאין קובץ env)
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/RecipeSiteDB';

mongoose.connect(mongoURI)
    .then(() => console.log('Connected successfully to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// טעינת הפורט מקובץ ה-env
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`The server is running on port: ${PORT}`);
});