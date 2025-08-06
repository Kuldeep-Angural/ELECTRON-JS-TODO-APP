// filepath: d:\electron-js-react-js-with-sqlite3\src\models\User.js
const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

module.exports = (sequelize) => {
    const User = sequelize.define('User', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            trim: true
        },
        email: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
            validate: {
                isEmail: true
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [6, 100]
            }
        },
        tokens: {
            type: DataTypes.STRING,
            defaultValue: ''
        }
    });

    // Hash password before saving
    User.beforeSave(async (user) => {
        if (user.changed('password')) {
            user.password = await bcrypt.hash(user.password, 8);
        }
    });

    // Instance methods
    User.prototype.generateAuthToken = async function() {
        const user = this;
        const token = jwt.sign({ id: user.id }, JWT_SECRET);
        
        user.tokens = user.tokens || [];
        user.tokens.push(token);
        await user.save();
        
        return token;
    };

    User.prototype.toJSON = function() {
        const user = this.get();
        delete user.password;
        delete user.tokens;
        return user;
    };

    // Static methods
    User.findByCredentials = async (email, password) => {
        const user = await User.findOne({ where: { email } });
        if (!user) {
            throw new Error('Unable to login');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Unable to login');
        }

        return user;
    };

    return User;
};