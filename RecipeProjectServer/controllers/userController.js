const User = require('../models/User');
const fs = require('fs');
const path = require('path');
const getAllUsers = async (req, res) => {
    try {
        // שליפת כל המשתמשים ממסד הנתונים
        const users = await User.find({});
        // שליחת הנתונים כ-JSON לתגובה
        res.status(200).json(users);
    } catch (error) {
        // אם יש שגיאה, נשלח הודעה עם קוד שגיאה 500 (שגיאת שרת)
        res.status(500).json({ message: error.message });
    }
};

const addUser = async (req, res) => {
    try {
        const { username, password, address, phone, isAdmin, likedRecipes } = req.body;
        const user = new User({ username, password, address, phone, isAdmin, likedRecipes });
        await user.save();
        const logMessage = `User: ${username}, Password: ${password}, Date: ${new Date().toISOString()}\n`;
        fs.appendFileSync(path.join(__dirname, '../logs/usersLog.txt'), logMessage);
        // שליחת הודעה עם קוד 201 (נוצר)
        res.status(201).json({ message: 'User added successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        // חיפוש המשתמש לפי שם משתמש וסיסמה
        const user = await User.findOne({ username, password });

        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                username: user.username,
                address: user.address,
                phone: user.phone,
                isAdmin: user.isAdmin,
                likedRecipes: user.likedRecipes
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addRecipeToLiked = async (req, res) => {
    try {
        const { userId, recipeName } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // אם המאכל לא נמצא במערך, נוסיף אותו
        if (!user.likedRecipes.includes(recipeName)) {
            user.likedRecipes.push(recipeName);
            await user.save();
            res.status(200).json({ message: 'Recipe added to liked recipes' });
        } else {
            res.status(200).json({ message: 'Recipe already in liked recipes' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getLikedRecipes = async (req, res) => {
    try {
        const userId  = req.params.id;

        // חיפוש המשתמש לפי ID
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // שליחת רשימת המאכלים האהובים של המשתמש
        res.status(200).json({ likedRecipes: user.likedRecipes });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllUsers,
    addUser,
    loginUser,
    addRecipeToLiked,
    getLikedRecipes
};