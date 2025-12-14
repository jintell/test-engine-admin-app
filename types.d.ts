import {AuthUrlResponse, ProfileAccount, TenantRequest, TenantResponse, UserPermissionResponse} from "./app/lib/model";

type EventPayloadMapping = {
    authOpenUrl: AuthUrlResponse,
    openExternalUrl: string,
    deepLink: string,
    "open-url": string,
    "second-instance": string,
    loadUser: string,
    logOutUser: string,
    loadPermissions: string,
    loadTenant: string,
    addTenantUser: string,
    updateTenantUser: string,
}

type UnsubscribeFunction = () => void;

interface Window {
    auth: {
        loadAuthUrl: () => Promise<void>;
        loadUserAccount: () => Promise<ProfileAccount>;
        loadUserPermissions: () => Promise<UserPermissionResponse>;
        logOut: () => Promise<void>;
    },
    api: {
        onReceive: (callback: (data: any) => void) => UnsubscribeFunction;
        loadTenant: () => Promise<TenantResponse>;
        addNewTenant: (payload: TenantRequest) => Promise<TenantResponse>;
        updateTenantUser: (payload: any) => Promise<TenantResponse>;
    }
}