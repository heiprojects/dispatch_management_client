import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TGeRolesResponse} from "../../types/server.ts";


const rolesAPIAdapter = {
    async getRoles(): Promise<CustomApiPostResponse<TGeRolesResponse>> {
        return apiRequest<TGeRolesResponse>({method: "GET", data: {}, path: "roles/", type: "PUBLIC"})
    }
}
export default rolesAPIAdapter