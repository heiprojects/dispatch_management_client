import {TAgent} from "../../types/data.ts";
import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TCreateAgentRequest, TGetAgentsResponse, TUpdateAgentRequest} from "../../types/server.ts";


const agentsAPIAdapter = {
    async createAgent({
                          name,
                          gender,
                          phone,
                          date_of_birth,
                          admin,
                          is_active
                      }: TCreateAgentRequest): Promise<CustomApiPostResponse<TAgent>> {
        return apiRequest<TAgent>({
            method: "POST",
            // HT99 to remove: is_busy: false, has_car_available: true, station: 1, role: 1
            data: {
                admin,
                name,
                gender,
                phone,
                date_of_birth,
                is_active,
                is_busy: false,
                has_car_available: true,
                station: 1,
                role: 1
            },
            path: `agents/`,
            type: "PRIVATE"
        })
    },
    async getAgents(pageNumber: number): Promise<CustomApiPostResponse<TGetAgentsResponse>> {
        return apiRequest<TGetAgentsResponse>({
            method: "GET",
            data: {},
            path: `agents/?page=${pageNumber}`,
            type: "PRIVATE"
        })
    },
    async updateAgent({
                          id,
                          name,
                          gender,
                          phone,
                          date_of_birth
                      }: TUpdateAgentRequest): Promise<CustomApiPostResponse<TAgent>> {
        return apiRequest<TAgent>({
            method: "PATCH",
            data: {id, name, gender, phone, date_of_birth},
            path: `agents/${id}/`,
            type: "PRIVATE"
        })
    },
    async deactivateAgent({
                              id,
                          }: { id: number }): Promise<CustomApiPostResponse<object>> {
        return apiRequest<TAgent>({
            method: "POST",
            data: {id},
            path: `agents/${id}/deactivate/`,
            type: "PRIVATE"
        })
    },
    async activateAgent({
                            id,
                        }: { id: number }): Promise<CustomApiPostResponse<object>> {
        return apiRequest<TAgent>({
            method: "POST",
            data: {id},
            path: `agents/${id}/activate/`,
            type: "PRIVATE"
        })
    },
    async getAgentsByNames(nameQuery: string): Promise<CustomApiPostResponse<TAgent[]>> {
        return apiRequest<TAgent[]>({
            method: "GET",
            data: {},
            path: `agents/autocomplete/?q=${nameQuery}`,
            type: "PRIVATE"
        })
    }
}
export default agentsAPIAdapter

