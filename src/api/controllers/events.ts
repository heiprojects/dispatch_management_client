import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TGetEventsResponse} from "../../types/server.ts";


const eventsAPIAdapter = {
    async createEvent(formData: object) {
        console.log("formData", formData)
        return {code: "SUCCESS", data: {}}

    },
    async getEvents(): Promise<CustomApiPostResponse<TGetEventsResponse>> {
        return apiRequest<TGetEventsResponse>({method: "GET", data: {}, path: "event/", type: "PRIVATE"})
    },
    async deleteEvent({id}: {id: number}): Promise<CustomApiPostResponse<object>> {
        return apiRequest<object>({method: "POST", data: {}, path: `event/${id}/delete/`, type: "PRIVATE"})
    }
}
export default eventsAPIAdapter

