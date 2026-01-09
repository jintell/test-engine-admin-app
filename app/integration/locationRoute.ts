import {CountryResponse, GenericResponse, StateResponse,} from "../lib/model.js";
import {getRegisteredCountries, getStateByCountryCode} from "../lib/api.js";

export const getCountries = async () : Promise<GenericResponse<CountryResponse>> => {
    return await getRegisteredCountries(200).then(resp => resp.data)
}

export const getStates = async (countryCode: string) : Promise<GenericResponse<StateResponse>> => {
    return await getStateByCountryCode(countryCode).then(resp => resp.data)
}

