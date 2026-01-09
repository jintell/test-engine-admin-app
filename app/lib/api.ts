/**
 * High-level API helpers built on top of the httpClient.
 * Add domain-specific functions here, e.g., auth, profile, etc.
 */

import {
    httpGet,
    httpPost,
    httpPut,
    httpPatch,
    httpDelete,
    ApiError,
    setAuthToken,
    clearAuthToken,
    setAppInfo,
    clearAllAppInfo
} from './httpClient.js';
import type { ApiResponse } from './httpClient.js';
import {
    AuthUrlResponse, CompanyResponse, CountryResponse,
    EmptyRequest, GenericResponse,
    LoginResponse, ProfileAccount, ProfileUpdateRequest, SignerConfig, StateResponse,
    TenantDocumentUpdateRequest, TenantRequest, TenantResponse,
    UserPermissionResponse
} from "./model.js";

export { httpGet, httpPost, httpPut, httpPatch, httpDelete, ApiError, setAuthToken, clearAuthToken, setAppInfo, clearAllAppInfo  };
export type { ApiResponse };
export * from './model.js';

// Auth
let APP_ID = process.env.APPLICATION_ID;
// @ts-ignore
const SERVER_SECRET_KEY = process.env.SERVER_SK;

// curl -X GET "http://localhost:9012/v1/location/countries/1?page=0&size=10" \
//  -H 'accept: application/json'


// curl -X GET "http://localhost:9012/v1/location/states/country/NG?page=0&size=10" \
 // -H 'accept: application/json'

// Auth Endpoints
const AUTHORIZE_URL = `/v1/auth/users/authorize/endpoint/${APP_ID}`;
const EXCHANGE_CODE_URL = `/v1/auth/users/token/endpoint/${APP_ID}`;
const RENEW_TOKEN_URL = `/v1/auth/users/token/renewal/endpoint/${APP_ID}`;
const USER_PERMISSION = `/v1/users/permissions`;
const USER_PROFILE = `/v1/users/profiles`;
const LOG_OUT_URL =  `/v1/auth/users/logout/endpoint`;
const CHANGE_ROLE_URL =  `/v1/users/role/change`;

// EXAM ADMIN TENANT API Endpoints
const TENANT_URL = `/v1/admin/tenants`;
const TENANT_WITH_ID_URL = `/v1/admin/tenants/`;
const TENANT_BY_USER_URL = `/v1/admin/tenants/users/id`;
const TENANT_UPDATE_DOCUMENT_URL = `/documents/verification`;
const TENANT_ACTIVATE_URL = `/activate`;
const TENANT_DEACTIVATE_URL = `/deactivate`;

// LOCATION/ADDRESS API Endpoints
const COUNTRIES_URL = `/v1/location/countries`;
const STATES_URL = `/v1/location/states`;


export { APP_ID };
export { SERVER_SECRET_KEY };

export async function getAuthorizerUrl() {
    return httpGet<AuthUrlResponse>(AUTHORIZE_URL, { withAuth: false, base: 'apiV1' });
}

export async function requestAccessTokenByAuthorizationCode(code: string | null) {
    // If your login is public, you can disable auth header injection:
    return httpPost<LoginResponse, EmptyRequest>(`${EXCHANGE_CODE_URL}/${code}`, {}, { withAuth: false, base: 'apiV1' });
}

export async function renewAccessToken(refreshToken: string | null) {
    return httpPost<LoginResponse, EmptyRequest>(`${RENEW_TOKEN_URL}/${refreshToken}`, {}, { withAuth: false, base: 'apiV1' });
}

// Profile
export async function fetchProfile() {
    return httpGet<ProfileAccount>(USER_PROFILE, { base: 'apiV1' });
}

// export async function updateProfile(publicId: string, body: ProfileUpdateRequest) {
//     return httpPut<ProfileAccount, ProfileUpdateRequest>(`${USER_PROFILE_ADMIN}${publicId}`, body, { base: 'apiV1' });
// }

export async function loadUserPermissions() {
    return httpGet<UserPermissionResponse>(USER_PERMISSION, { base: 'apiV1' });
}

export async function logout() {
    return httpGet<string>(`${LOG_OUT_URL}?appId=${APP_ID}`, { base: 'apiV1' });
}

// Change User Role
export async function requestUserRoleChange(publicId: string, username: string) {
    const cfg: SignerConfig = {
        secret: SERVER_SECRET_KEY as string,
        saltBytes: 16,
        saltFormat: 'base64',
        tsSkewSecs: 0
    }
    // @ts-ignore
    const headers = await buildSignedHeaders(publicId, username, 'STANDARD', cfg);
    return httpPut<CompanyResponse>(`${CHANGE_ROLE_URL}`, {},{ base: 'apiV1', headers });
}

// Tenant Admin API
export async function createTenant(body: TenantRequest) {
    return httpPost<TenantResponse, TenantRequest>(`${TENANT_URL}`, body, { base: 'api' });
}

export async function getTenantByUser() {
    return httpGet<TenantResponse>(`${TENANT_BY_USER_URL}`, { base: 'api' });
}

export async function updateTenantById(tenantId: string, body: TenantRequest) {
    return httpPatch<TenantResponse, TenantRequest>(`${TENANT_WITH_ID_URL}${tenantId}`, body, { base: 'api' });
}

export async function updateTenantDocument(tenantId: string, body: TenantDocumentUpdateRequest) {
    return httpPatch<TenantResponse, TenantDocumentUpdateRequest>(`${TENANT_WITH_ID_URL}${tenantId}${TENANT_UPDATE_DOCUMENT_URL}`, body, { base: 'apiV1' });
}

export async function activateTenantById(tenantId: string) {
    return httpGet<TenantResponse>(`${TENANT_WITH_ID_URL}${tenantId}${TENANT_ACTIVATE_URL}`, { base: 'api' });
}

export async function deactivateTenantById(tenantId: string) {
    return httpGet<TenantResponse>(`${TENANT_WITH_ID_URL}${tenantId}${TENANT_DEACTIVATE_URL}`, { base: 'api' });
}

export async function getRegisteredCountries(size: number) {
    return httpGet<GenericResponse<CountryResponse>>(`${COUNTRIES_URL}?page=0&size=${size}`, { base: 'apiV2' });
}

export async function getStateByCountryCode(code: string) {
    return httpGet<GenericResponse<StateResponse>>(`${STATES_URL}/country/${code}?page=0&size=51`, { base: 'apiV2' });
}
