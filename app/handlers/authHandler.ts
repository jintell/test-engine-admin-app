import {ipcMainHandler, ipcMainHandler2, ipcWebContentsSend} from "../util.js";
import {
    exchangeCodeForToken,
    getAuthRoute,
    getRefreshToken,
    getUser,
    getUserPermission,
    signOut,
} from "../integration/authRoutes.js";
import {EventPayloadMapping} from "../../types.js";
import {AuthToken, AuthUrlResponse, LoginResponse, ProfileAccount, UserPermissionResponse} from "../lib/model.js";
import {app, BrowserWindow, shell, WebContents} from "electron";
import {clearStoredAuthToken, loadAuthToken, saveAuthToken} from "../lib/httpClient.js";

const PROTOCOL = process.env.PROTOCOL || '';
let refreshing: Promise<string | undefined>;

export const loadAuthUrlHandler = <Key extends keyof EventPayloadMapping>(key: Key) => {
    ipcMainHandler2(key, async () => {
        const url: AuthUrlResponse = await getAuthRoute();
        return await shell.openExternal(url as any as string);
    });
}

export const signOutHandler = <Key extends keyof EventPayloadMapping>(
    key: Key) => {
    ipcMainHandler2(key, async () => {
        const url: string = await signOut();
        // await shell.openExternal(url);
        await clearStoredAuthToken();
        app.quit();
    });
}

export const userPermissionHandler = <Key extends keyof EventPayloadMapping>(key: Key) => {
    ipcMainHandler2(key, async () => {
        return await getUserPermission();
    });
}

export const loadToken = () => {
    ( async () => {
        const tokens = await loadAuthToken();
        if (!tokens || !tokens.access_token) throw new Error("Not authenticated");

        const expiresAt: number = getExpFromToken(tokens.access_token) * 1000;

        const aboutToExpire = expiresAt - Date.now() < 90 * 1000;
        if (aboutToExpire) {
            return await refreshToken();
        }

        return tokens.access_token;
    })();
}

export const loadUser = <Key extends keyof EventPayloadMapping>(key: Key) => {
    ipcMainHandler2(key, async () => {
        const userResp: ProfileAccount = await getUser();
        if (userResp?.data) {
            return {user: userResp?.data};
        }else throw new Error("User Not authenticated");
    });
}

export const deepLinkEventHandler = <Key extends keyof EventPayloadMapping>(
    key: Key,
    mainWindow: BrowserWindow) => {
    // Required for Windows — ensure a single instance
    const gotLock = app.requestSingleInstanceLock();
    if (!gotLock) {
        app.quit();
        process.exit(0);
    }else {
        // Windows: first instance deep link
        let url = process.argv.find(arg => arg.startsWith(PROTOCOL.concat("://")));
        if (url) handleDeepLink(key, url);

        app.on("second-instance", (event, argv) => {
            // Windows: a deep link is sent in argv
            url = argv.find(arg => arg.startsWith(PROTOCOL.concat("://")));
            if (url) handleDeepLink(key, url);

            if (mainWindow) {
                if (mainWindow.isMinimized()) mainWindow.restore();
                mainWindow.focus();
            }
        });

        // macOS: open-url event
        app.on("open-url", (event, url) => {
            event.preventDefault();
            handleDeepLink(key, url);
        });
    }
}

export const scheduleAutoRefresh = () => {
    loadAuthToken().then(token => {
        if(!token) return;
        const exp = getExpFromToken(token.access_token);
        const expiresAt = exp * 1000;
        console.log("expires at:", new Date(expiresAt));

        const now = Date.now();
        const refreshIn = Math.max(expiresAt - now - 2 * 60 * 1000, 5000);
        console.log("Token will refresh in", refreshIn / 1000, "seconds");

        setTimeout(refreshToken, refreshIn);
    });
}

const handleDeepLink = <Key extends keyof EventPayloadMapping>(
    key: Key,
    url: string) => {

    // parse URL parameters
    const parsed = new URL(url);
    const route: string = parsed.hostname;          // e.g. myapp://callback  → "callback"
    const code: string | unknown = parsed.searchParams.get("code");
    console.log("Received route: ", route);
    console.log("Received code: ", code);

    (async () => {
        const resp: LoginResponse = await exchangeCodeForToken(code as string);
        if(resp.data) {
            const data = resp.data;

            await saveAuthToken(data as AuthToken);

            // Retrieve the user account info
            const userResp: ProfileAccount = await getUser();
            if(userResp?.data) {
                const user = userResp?.data;
                // send it to the renderer
                if (BrowserWindow.getAllWindows().length > 0) {
                    const wc: WebContents = BrowserWindow.getAllWindows()[0].webContents;
                    // @ts-ignore
                    ipcWebContentsSend(key, wc, { user });
                }
            }
        }
    })();
}

const refreshToken = async () => {
    if (refreshing) return refreshing; // prevent parallel refresh

    refreshing = (async () => {
        const token = await loadAuthToken();
        if (!token) throw new Error("No refresh token found");

        try {
            const resp = await getRefreshToken(token.refresh_token as string);
            if (resp.data) {
                const data = resp.data;

                await saveAuthToken(data as AuthToken);

                scheduleAutoRefresh(); // re-arm timer
                return data.access_token;
            }
        }catch (e) {
            console.log(e);
            console.log("Failed to refresh token");
            await clearStoredAuthToken();
        }
    })();

    return refreshing;
}

function getExpFromToken(token: string) {
    const payloadBase64 = token.split('.')[1];
    const payloadJson = Buffer.from(payloadBase64, 'base64').toString('utf8');
    const payload = JSON.parse(payloadJson);
    return payload.exp;  // exp has been in seconds since Unix epoch
}
