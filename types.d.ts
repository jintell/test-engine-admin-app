import {
    AuthUrlResponse,
    CountryResponse,
    GenericResponse,
    ProfileAccount,
    StateResponse,
    TenantRequest,
    TenantResponse,
    UserPermissionResponse
} from "./app/lib/model.js";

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
    loadCountry: string,
    loadStates: string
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
        loadCountry: () => Promise<GenericResponse<CountryResponse>>;
        loadStates: (countryCode: string) => Promise<GenericResponse<StateResponse>>;
    }
}