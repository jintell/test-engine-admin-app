import {EventPayloadMapping} from "../../types.js";
import {ipcMainHandler2, ipcMainPayloadHandler} from "../util.js";
import {getCountries, getStates} from "../integration/locationRoute.js";

export const getCountryHandler = <Key extends keyof EventPayloadMapping>(key: Key) => {
    ipcMainHandler2(key, async () => {
        return await getCountries();
    });
}

export const getStateHandler = <Key extends keyof EventPayloadMapping>(key: Key) => {
    ipcMainPayloadHandler(key, async (countryCode: string) => {
        return await getStates(countryCode);
    });
}
