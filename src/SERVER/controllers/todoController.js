const { ipcMain } = require('electron');
const database = require('../models');

function setupTodoHandlers() {
    ipcMain.handle('todos:getAll', async () => {
        try {
            const { Todo } = database.getModels();
            const todos = await Todo.findAll({
                order: [['DT', 'DESC']]
            });
            return { success: true, todos };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('todos:add', async (event, { todo }) => {
        try {
            const { Todo } = database.getModels();
            const dt = Date.now();
            const newTodo = await Todo.create({
                DT: dt,
                ToDo: todo
            });
            return { success: true, todo: newTodo };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('todos:delete', async (event, { dt }) => {
        try {
            const { Todo } = database.getModels();
            await Todo.destroy({
                where: { DT: dt }
            });
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });
}

module.exports = setupTodoHandlers;