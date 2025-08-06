const { app, BrowserWindow } = require('electron');
const isDev = require('electron-is-dev');
const path = require('path');
const DatabaseConfig = require('../src/SERVER/config/database');
const database = require('../src/SERVER/models');
const setupTodoHandlers = require('../src/SERVER/controllers/todoController');
const setupUserHandlers = require('../src/SERVER/controllers/userController');

let mainWindow;

async function createWindow() {
    try {
        mainWindow = new BrowserWindow({
            width: 900,
            height: 680,
            webPreferences: {
                nodeIntegration: true,
                contextIsolation: true,
                preload: path.join(__dirname, 'preload.js')
            }
        });

        // Get database path from user
        const dbPath = await DatabaseConfig.getDatabasePath(mainWindow);
        
        // Initialize database with selected path
        await database.initialize(dbPath);
        console.log('Database initialized at:', dbPath);

        // Setup IPC handlers after database is initialized
        setupUserHandlers();
        setupTodoHandlers();

        mainWindow.loadURL(
            isDev
                ? 'http://localhost:3000'
                : `file://${path.join(__dirname, '../build/index.html')}`
        );

        if (isDev) {
            mainWindow.webContents.openDevTools();
        }
    } catch (error) {
        console.error('Error starting application:', error);
        app.quit();
    }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});