import { app, BrowserWindow } from 'electron';
import {isDev} from "./util.js";
import {getPreloadPath, getUIPath} from "./pathResolver.js";
import {registerHandlers} from "./ipcRegister.js";

let mainWindow;
const PROTOCOL: string | undefined = process.env.PROTOCOL || "";

async function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1440,
        height: 960,
        webPreferences: {
            preload: getPreloadPath(),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    loadWindow(mainWindow);
    // Load the register IPC handlers
    registerHandlers(mainWindow);
}

function loadWindow(mainWindow: BrowserWindow) {
    if(isDev()) {
        mainWindow.loadURL("http://localhost:51173/")
            .then(r => { console.log("loaded")});
    }else {
        mainWindow.loadFile(getUIPath()).then(r => {console.log("loaded")});
    }
}

app.whenReady().then(()=> {
    console.log("App is ready ", PROTOCOL);
    // Register protocol (only works after the app is installed)
    if(!app.isPackaged) {
        console.log("Skipping protocol registration in dev mode.");
        const success = app.setAsDefaultProtocolClient(PROTOCOL);
        console.log(success? "Protocol registered!" : "Protocol registration failed!");
    }else {
        const success = app.setAsDefaultProtocolClient(PROTOCOL);
        console.log(success? "Protocol registered!" : "Protocol registration failed!");
    }
    createWindow().then(r => {});
});