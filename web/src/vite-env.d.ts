import {
    CountryResponse,
    GenericResponse,
    type ProfileAccount, StateResponse,
    TenantRequest,
    TenantResponse,
    UserPermissionResponse
} from "../../app/lib/model.ts";
import {UnsubscribeFunction} from "../../types";

export {};

declare global {
    interface Window {
        auth: {
            loadAuthUrl: () => Promise<void>;
            loadUserAccount: () => Promise<ProfileAccount>;
            loadUserPermissions: () => Promise<UserPermissionResponse>;
            logOut: () => Promise<void>;
        }
        api: {
            onReceive: (callback: (data: any) => void) => UnsubscribeFunction;
            loadTenant: () => Promise<TenantResponse>;
            addNewTenant: (payload: TenantRequest) => Promise<TenantResponse>;
            updateTenantUser: (payload: any) => Promise<TenantResponse>;
            loadCountry: () => Promise<GenericResponse<CountryResponse>>;
            loadStates: (countryCode: string) => Promise<GenericResponse<StateResponse>>;
        }
    }
}