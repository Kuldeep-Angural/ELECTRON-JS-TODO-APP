const { ipcMain } = require('electron');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const database = require('../models');

const JWT_SECRET = 'your-secret-key'; // In production, use environment variables

console.log("user controller works!");

function setupUserHandlers() {
    ipcMain.handle('auth:register', async (event, userData) => {
        console.log("inside register");
        
        try {
            const { User } = database.getModels();
            
            // Check if user exists
            const existingUser = await User.findOne({
                where: { email: userData.email }
            });

            if (existingUser) {
                return { success: false, error: 'Email already registered' };
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(userData.password, 10);

            // Create user
            const user = await User.create({
                name:userData.name,
                email: userData.email,
                password: hashedPassword
            });

            // Generate token
            const token = jwt.sign({ id: user.id }, JWT_SECRET, {
                expiresIn: '24h'
            });

            return {
                success: true,
                user: { id: user.id, email: user.email },
                token
            };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, error: 'Registration failed' };
        }
    });

    ipcMain.handle('auth:login', async (event, credentials) => {
        console.log("inside login");

        try {
            const { User } = database.getModels();
            
            const user = await User.findOne({
                where: { email: credentials.email }
            });

            console.log(user, credentials.password);
            

            if (!user) {
                return { success: false, error: 'User not found' };
            }

            const isValidPassword = await bcrypt.compare(
                credentials.password,
                user.password
            );

            if (!isValidPassword) {
                return { success: false, error: 'Invalid password' };
            }

            const token = jwt.sign({ id: user.id }, JWT_SECRET, {
                expiresIn: '24h'
            });

            return {
                success: true,
                user: { id: user.id, email: user.email },
                token
            };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Login failed' };
        }
    });

    ipcMain.handle('auth:getAll', async () => {
        try {
            const { User } = database.getModels();
            const users = await User.findAll({
                attributes: ['id', 'email']
            });
            return { success: true, users };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });
}

module.exports = setupUserHandlers;