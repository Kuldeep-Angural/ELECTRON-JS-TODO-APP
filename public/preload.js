// public/preload.js
const { contextBridge, ipcRenderer } = require("electron");

console.log("🚀 Preload script loaded");

contextBridge.exposeInMainWorld("api", {
  todos: {
    getAll: async () => {
      return await ipcRenderer.invoke("todos:getAll");
    },
    add: async (todo, dt) => {
      return await ipcRenderer.invoke("todos:add", { todo, dt });
    },
    delete: async (dt) => {
      return await ipcRenderer.invoke("todos:delete", { dt });
    },
  },
  auth: {
    register: async (userData) => {
      console.log("Registering user:", userData);
      return await ipcRenderer.invoke("auth:register", userData);
    },
    login: async (credentials) => {
      console.log("Logging in user:", credentials);
      return await ipcRenderer.invoke("auth:login", credentials);
    },
    logout: async () => {
      return await ipcRenderer.invoke("auth:logout");
    },
  },
});
