import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TGetAdminsResponse} from "../../types/server.ts";


const adminsAPIAdapter = {
    async getAdmins(): Promise<CustomApiPostResponse<TGetAdminsResponse>> {
        return apiRequest<TGetAdminsResponse>({method: "GET", data: {}, path: "admin/", type: "PUBLIC"})
    }
}
export default adminsAPIAdapter