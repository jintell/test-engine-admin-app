import {contextBridge, ipcRenderer} from "electron";
import {EventPayloadMapping, Window} from "../types.js";
import {TenantRequest, TenantUpdateRequest} from "./lib/model.js";

contextBridge.exposeInMainWorld("auth", {
    loadAuthUrl: () => ipcRenderer.invoke("authOpenUrl"),
    loadUserAccount: () => ipcRenderer.invoke("loadUser"),
    loadUserPermissions: () => ipcRenderer.invoke("loadPermissions"),
    logOut: () => ipcRenderer.invoke("logOutUser")
} satisfies Window['auth']);

contextBridge.exposeInMainWorld("api", {
    onReceive: (callback) =>
        handleIpcOn("deepLink", (data: any) => {
            callback(data)
        }),
    loadTenant: () => ipcRenderer.invoke("loadTenant"),
    addNewTenant: (payload: TenantRequest) => ipcRenderer.invoke("addTenantUser", payload),
    updateTenantUser: (payload: TenantUpdateRequest) => ipcRenderer.invoke("updateTenantUser", payload),
    loadCountry: () => ipcRenderer.invoke("loadCountry"),
    loadStates: (countryCode: string) => ipcRenderer.invoke("loadStates", countryCode)
} satisfies Window['api']);


function handleIpcOn<Key extends keyof EventPayloadMapping>(
    key: Key,
    callback: (payload: EventPayloadMapping[Key]) => void
) {
    const cb = (_: Electron.IpcRendererEvent, payload: any) => callback(payload);
    ipcRenderer.on(key, cb);
    return () => ipcRenderer.off(key, cb);
}