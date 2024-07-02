import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TCreateInstrumentRequest, TGetInstrumentsResponse} from "../../types/server.ts";


const instrumentsAPIAdapter = {
    async createInstrument({instrument}:{instrument: TCreateInstrumentRequest}) {
        return apiRequest<TGetInstrumentsResponse>({method: "POST", data: instrument, path: "instrument/", type: "PRIVATE"})
    },
    async getInstruments(): Promise<CustomApiPostResponse<TGetInstrumentsResponse>> {
        return apiRequest<TGetInstrumentsResponse>({method: "GET", data: {}, path: "instrument/", type: "PRIVATE"})
    },
    async updateInstrument({instrumentID, instrument}:{instrumentID: number, instrument: TCreateInstrumentRequest}){
        return apiRequest<TGetInstrumentsResponse>({method: "PATCH", data: instrument, path: `instrument/${instrumentID}/`, type: "PRIVATE"})
    },
    async deleteInstrument({
                              id,
                          }: { id: number }): Promise<CustomApiPostResponse<object>> {
        return apiRequest<object>({
            method: "POST",
            data: {id},
            path: `instrument/${id}/delete/`,
            type: "PRIVATE"
        })
    },
}
export default instrumentsAPIAdapter

