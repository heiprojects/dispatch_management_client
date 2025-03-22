import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TCreateEventRequest, TGetEventsResponse} from "../../types/server.ts";
import {TEvent} from "../../types/data.ts";

const eventsAPIAdapter = {
    async createEvent({
                          patient,
                          chief_complaint,
                          agents,
                          time,
                          admin,
                          is_deleted
                      }: TCreateEventRequest): Promise<CustomApiPostResponse<TEvent>> {
        return apiRequest<TEvent>({
            method: "POST",
            data: {admin, patient, chief_complaint, time, is_deleted, agents},
            path: `event/`,
            type: "PRIVATE"
        })
    },
    async getEvents(pageNumber:number): Promise<CustomApiPostResponse<TGetEventsResponse>> {
        return apiRequest<TGetEventsResponse>({method: "GET", data: {}, path: `event/?page=${pageNumber}`, type: "PRIVATE"})
    },
    async deleteEvent({id}: {id: number}): Promise<CustomApiPostResponse<object>> {
        return apiRequest<object>({method: "POST", data: {}, path: `event/${id}/delete/`, type: "PRIVATE"})
    }
}
export default eventsAPIAdapter

