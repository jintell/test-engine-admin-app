import {BrowserWindow} from "electron";
import {
    deepLinkEventHandler,
    loadAuthUrlHandler,
    loadToken, loadUser,
    scheduleAutoRefresh,
    signOutHandler,
    userPermissionHandler
} from "./handlers/authHandler.js";
import {addTenant} from "./integration/tenantRoute.js";
import {addTenantHandler, getTenantHandler, updateTenantHandler} from "./handlers/tenantHandler.js";
import {TenantRequest, TenantUpdateRequest} from "./lib/model.js";

export const registerHandlers = (mainWindow: BrowserWindow) => {
    registerAuthHandlers(mainWindow);
    registerTenantApiHandlers();
}

const registerAuthHandlers = (mainWindow: BrowserWindow) => {
    loadAuthUrlHandler("authOpenUrl");
    deepLinkEventHandler("deepLink", mainWindow);
    signOutHandler('logOutUser');
    userPermissionHandler("loadPermissions");
    loadToken();
    scheduleAutoRefresh();
    loadUser("loadUser");
}

const registerTenantApiHandlers = () => {
    getTenantHandler("loadTenant");
    addTenantHandler("addTenantUser");
    updateTenantHandler("updateTenantUser");
}