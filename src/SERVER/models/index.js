const { Sequelize } = require('sequelize');
const DatabaseConfig = require('../config/database');

class Database {
    constructor() {
        this.sequelize = null;
        this.Todo = null;
        this.User =null
    }

    async initialize(dbPath) {
        try {
            const path = dbPath || DatabaseConfig.getDefaultPath();
            
            if (!DatabaseConfig.validatePath(path)) {
                throw new Error('Invalid database path');
            }

            this.sequelize = new Sequelize({
                dialect: 'sqlite',
                storage: path,
                logging: false
            });

            // Initialize models
            this.Todo = require('./Todo')(this.sequelize);
            this.User= require('./Users')(this.sequelize);

            // Sync database
            await this.sequelize.sync();
            console.log('Database synchronized successfully');

            return true;
        } catch (error) {
            console.error('Database initialization error:', error);
            throw error;
        }
    }

    getModels() {
        if (!this.sequelize) {
            throw new Error('Database not initialized');
        }
        return {
            Todo: this.Todo,
            User:this.User,
            sequelize: this.sequelize
        };
    }
}

module.exports = new Database();