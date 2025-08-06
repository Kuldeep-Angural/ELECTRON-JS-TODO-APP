const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Todo = sequelize.define('Todo', {
        DT: {
            type: DataTypes.INTEGER,
            primaryKey: true
        },
        ToDo: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        timestamps: false,
        tableName: 'ToDos'
    });

    return Todo;
};