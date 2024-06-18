import {TEvent} from "../../types/data.ts";


const eventsAPIAdapter = {
    async createEvent(formData: object) {
        console.log("formData", formData)
        return {code: "SUCCESS", data: {}}

    },
    async getEvents(filters: object): Promise<{ code: "SUCCESS" | "ERROR", data: TEvent[] }> {
        console.log("getEvents", filters)
        return {
            code: "SUCCESS", data: []
        }
    }
}
export default eventsAPIAdapter

