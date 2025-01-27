import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {
    TCreatePatientRequest,
    TGetPatientsResponse,
    TUpdatePatientRequest
} from "../../types/server.ts";
import {TPatient} from "../../types/data.ts";


const patientsAPIAdapter = {
    async createPatient({
                            name,
                            location,
                            date_of_birth,
                            admin,
                            is_active
                        }: TCreatePatientRequest): Promise<CustomApiPostResponse<TPatient>> {
        return apiRequest<TPatient>({
            method: "POST",
            data: {admin, name, location, date_of_birth, is_active},
            path: `patient/`,
            type: "PRIVATE"
        })
    },
    async getPatients(pageNumber: number): Promise<CustomApiPostResponse<TGetPatientsResponse>> {
        return apiRequest<TGetPatientsResponse>({
            method: "GET",
            data: {},
            path: `patient/?page=${pageNumber}`,
            type: "PRIVATE"
        })
    },
    async updatePatient({
                            id,
                            name,
                            location,
                            date_of_birth
                        }: TUpdatePatientRequest): Promise<CustomApiPostResponse<TPatient>> {
        return apiRequest<TPatient>({
            method: "PATCH",
            data: {name, location, date_of_birth},
            path: `patient/${id}/`,
            type: "PRIVATE"
        })
    },
    async deactivatePatient({
                                id,
                            }: { id: number }): Promise<CustomApiPostResponse<object>> {
        return apiRequest<TPatient>({
            method: "POST",
            data: {id},
            path: `patient/${id}/deactivate/`,
            type: "PRIVATE"
        })
    },
    async activatePatient({
                              id,
                          }: { id: number }): Promise<CustomApiPostResponse<object>> {
        return apiRequest<TPatient>({
            method: "POST",
            data: {id},
            path: `patient/${id}/activate/`,
            type: "PRIVATE"
        })
    },

    async getPatientsByNames(nameQuery: string): Promise<CustomApiPostResponse<TPatient[]>> {
        return apiRequest<TPatient[]>({
            method: "GET",
            data: {},
            path: `patient/autocomplete/?q=${nameQuery}`,
            type: "PRIVATE"
        })
    }
}
export default patientsAPIAdapter

