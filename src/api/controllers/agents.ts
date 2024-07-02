import {TAgent} from "../../types/data.ts";
import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TCreateAgentRequest, TGetAgentsResponse, TUpdateAgentRequest} from "../../types/server.ts";


const agentsAPIAdapter = {
    async createAgent({
                          name,
                          gender,
                          station,
                          phone,
                          date_of_birth,
                          admin,
                          is_active
                      }: TCreateAgentRequest): Promise<CustomApiPostResponse<TAgent>> {
        return apiRequest<TAgent>({
            method: "POST",
            data: {admin, name, gender, station, phone, date_of_birth, is_active},
            path: `agents/`,
            type: "PRIVATE"
        })
    },
    async getAgents(pageNumber: number): Promise<CustomApiPostResponse<TGetAgentsResponse>> {
        return apiRequest<TGetAgentsResponse>({method: "GET", data: {}, path: `agents/?page=${pageNumber}`, type: "PRIVATE"})
    },
    async updateAgent({
                          id,
                          name,
                          gender,
                          station,
                          phone,
                          date_of_birth
                      }: TUpdateAgentRequest): Promise<CustomApiPostResponse<TAgent>> {
        return apiRequest<TAgent>({
            method: "PATCH",
            data: {id, name, gender, station, phone, date_of_birth},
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
}
export default agentsAPIAdapter

