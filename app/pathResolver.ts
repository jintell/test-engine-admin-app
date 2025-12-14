import * as path from "node:path";
import {isDev} from "./util.js";
import {app} from "electron";


export function getPreloadPath() {
    return path.join(app.getAppPath(), '/app/dist-electron/preload.cjs');
}

export function getUIPath() {
    console.log(app.getAppPath())
    return path.join(app.getAppPath() + '/web/dist/index.html')
}

export function getAssetPath() {
    return path.join(app.getAppPath(), isDev() ? '.':'..', '/src/assets')
}