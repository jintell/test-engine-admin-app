import {BrowserWindow} from "electron";
import {
    deepLinkEventHandler,
    loadAuthUrlHandler,
    loadToken, loadUser,
    scheduleAutoRefresh,
    signOutHandler,
    userPermissionHandler
} from "./handlers/authHandler.js";
import {addTenantHandler, getTenantHandler, updateTenantHandler} from "./handlers/tenantHandler.js";
import {getCountryHandler, getStateHandler} from "./handlers/locationHandler.js";

export const registerHandlers = (mainWindow: BrowserWindow) => {
    registerAuthHandlers(mainWindow);
    registerTenantApiHandlers();
    registerLocationApiHandlers();
}

const registerAuthHandlers = async (mainWindow: BrowserWindow) => {
    loadAuthUrlHandler("authOpenUrl");
    deepLinkEventHandler("deepLink", mainWindow);
    signOutHandler('logOutUser');
    userPermissionHandler("loadPermissions");
    loadToken();
    scheduleAutoRefresh();
    loadUser("loadUser");
    // clearStoredAuthToken();
}

const registerTenantApiHandlers = () => {
    getTenantHandler("loadTenant");
    addTenantHandler("addTenantUser");
    updateTenantHandler("updateTenantUser");
}

const registerLocationApiHandlers = () => {
    getCountryHandler("loadCountry");
    getStateHandler("loadStates");
}
