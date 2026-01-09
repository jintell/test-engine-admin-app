import {EventPayloadMapping} from "../../types.js";
import {ipcMainHandler2, ipcMainPayloadHandler} from "../util.js";
import {addTenant, getTenant, updateTenant} from "../integration/tenantRoute.js";
import {TenantRequest, TenantUpdateRequest} from "../lib/model.js";

export const getTenantHandler = <Key extends keyof EventPayloadMapping>(key: Key) => {
    ipcMainHandler2(key, async () => {
        return await getTenant();
    });
}

export const addTenantHandler = <Key extends keyof EventPayloadMapping>(
    key: Key) => {
    ipcMainPayloadHandler(key, async (payload: TenantRequest) => {
        return await addTenant(payload);
    });
}

export const updateTenantHandler = <Key extends keyof EventPayloadMapping>(
    key: Key) => {
    ipcMainPayloadHandler(key, async (payload: TenantUpdateRequest) => {
        return await updateTenant(payload.id, payload.body);
    });
}