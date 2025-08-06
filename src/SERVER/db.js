const { dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const isDev = require('electron-is-dev');

class DatabaseConfig {
    static async getDatabasePath(window) {
        try {
            const result = await dialog.showMessageBox(window, {
                type: 'question',
                buttons: ['Create New Database', 'Use Existing Database'],
                defaultId: 0,
                title: 'Database Selection',
                message: 'Would you like to create a new database or use an existing one?',
                cancelId: -1
            });

            if (result.response === -1) {
                return this.getDefaultPath();
            }

            if (result.response === 0) {
                // Create New Database
                const saveDialog = await dialog.showSaveDialog(window, {
                    title: 'Create New Database',
                    defaultPath: path.join(process.cwd(), 'database.sqlite3'),
                    filters: [
                        { name: 'SQLite Database', extensions: ['sqlite3', 'db'] }
                    ]
                });

                if (saveDialog.canceled) {
                    return this.getDefaultPath();
                }
                return saveDialog.filePath;
            } else {
                // Use Existing Database
                const openDialog = await dialog.showOpenDialog(window, {
                    title: 'Select Existing Database',
                    filters: [
                        { name: 'SQLite Database', extensions: ['sqlite3', 'db'] }
                    ],
                    properties: ['openFile']
                });

                if (openDialog.canceled) {
                    return this.getDefaultPath();
                }
                return openDialog.filePaths[0];
            }
        } catch (error) {
            console.error('Error selecting database:', error);
            return this.getDefaultPath();
        }
    }

    static getDefaultPath() {
        const userDataPath = isDev 
            ? process.cwd()
            : require('electron').app.getPath('userData');
        
        return path.join(userDataPath, 'database.sqlite3');
    }

    static validatePath(dbPath) {
        if (!dbPath) return false;
        
        try {
            // Check if directory exists, if not create it
            const dir = path.dirname(dbPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            return true;
        } catch (error) {
            console.error('Database path validation error:', error);
            return false;
        }
    }
}

module.exports = DatabaseConfig;