import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TGetStationsResponse} from "../../types/server.ts";


const stationsAPIAdapter = {
    getStations: function (): Promise<CustomApiPostResponse<TGetStationsResponse>> {
        return apiRequest<TGetStationsResponse>({method: "GET", data: {}, path: "station/", type: "PUBLIC"})
    }
}
export default stationsAPIAdapter