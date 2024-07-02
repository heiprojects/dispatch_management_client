import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TGetGendersResponse} from "../../types/server.ts";


const gendersAPIAdapter = {
    async getGenders(): Promise<CustomApiPostResponse<TGetGendersResponse>>{
        return apiRequest<TGetGendersResponse>({method: "GET", data: {}, path: "genders/", type: "PUBLIC"})
    }
}
export default gendersAPIAdapter