import {TenantRequest, TenantResponse} from "../lib/model.js";
import {
    activateTenantById,
    createTenant, deactivateTenantById,
    getTenantByUser,
    updateTenantById
} from "../lib/api.js";

export const getTenant = async () : Promise<TenantResponse> => {
    return await getTenantByUser().then(resp => resp.data);
}

export const addTenant = async (request: TenantRequest) : Promise<TenantResponse> => {
    return await createTenant(request).then(resp => resp.data);
}

export const updateTenant = async (
    tenantID: string,
    request: TenantRequest) : Promise<TenantResponse> => {
    return await updateTenantById(tenantID, request).then(resp => resp.data);
}

export const activateTenant = async (tenantID: string) : Promise<TenantResponse> => {
    return await activateTenantById(tenantID).then(resp => resp.data);
}

export const deactivateTenant = async (tenantID: string) : Promise<TenantResponse> => {
    return await deactivateTenantById(tenantID).then(resp => resp.data);
}