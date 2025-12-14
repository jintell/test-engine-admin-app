import {
    AuthUrlResponse,
    fetchProfile,
    getAuthorizerUrl, loadUserPermissions,
    LoginResponse, logout,
    ProfileAccount,
    renewAccessToken, requestAccessTokenByAuthorizationCode, UserPermissionResponse
} from "../lib/api.js";

export const getAuthRoute = async () : Promise<AuthUrlResponse> => {
    return await getAuthorizerUrl().then(resp => resp.data);
}

export const exchangeCodeForToken = async (code: string) : Promise<LoginResponse> => {
    return await requestAccessTokenByAuthorizationCode(code).then(resp => resp.data);
}

export const getRefreshToken = async (refreshToken: string) : Promise<LoginResponse> => {
    return await renewAccessToken(refreshToken).then(resp => resp.data);
}

export const getUser = async () : Promise<ProfileAccount> => {
    return await fetchProfile().then(resp => resp.data);
}

export const signOut = async () : Promise<string> => {
        const logOutUrl = await logout().then(resp => resp.data);
        new URL(logOutUrl);
        return String(logOutUrl).trim();
}

export const getUserPermission = async () : Promise<UserPermissionResponse> => {
    return await loadUserPermissions().then(resp => resp.data);
}
