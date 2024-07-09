import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TCreateInstrumentRequest, TGetInstrumentsResponse, TUpdateInstrumentRequest} from "../../types/server.ts";
import {TInstrument} from "../../types/data.ts";


const instrumentsAPIAdapter = {
    async createInstrument({instrument}: { instrument: TCreateInstrumentRequest }) {
        return apiRequest<TInstrument>({method: "POST", data: instrument, path: "instrument/", type: "PRIVATE"})
    },
    async getInstruments(pageNumber: number): Promise<CustomApiPostResponse<TGetInstrumentsResponse>> {
        return apiRequest<TGetInstrumentsResponse>({method: "GET", data: {}, path: `instrument/?page=${pageNumber}`, type: "PRIVATE"})
    },
    async updateInstrument({id, name, station, quantity, is_deleted}: TUpdateInstrumentRequest) {
        return apiRequest<TInstrument>({
            method: "PATCH", data: {
                 name, station, quantity, is_deleted
            }, path: `instrument/${id}/`, type: "PRIVATE"
        })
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

