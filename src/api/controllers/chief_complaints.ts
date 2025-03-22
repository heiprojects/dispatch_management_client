import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TGetChiefComplaintsResponse} from "../../types/server.ts";
import {TChiefComplaint} from "../../types/data.ts";


const chiefComplaintsAPIAdapter = {
    async getChiefComplaints(): Promise<CustomApiPostResponse<TGetChiefComplaintsResponse>> {
        return apiRequest<TGetChiefComplaintsResponse>({
            method: "GET",
            data: {},
            path: "chief_complaint/",
            type: "PUBLIC"
        })
    },
    async getChiefComplaintsByNames(nameQuery: string): Promise<CustomApiPostResponse<TChiefComplaint[]>> {
        return apiRequest<TChiefComplaint[]>({
            method: "GET",
            data: {},
            path: `chief_complaint/autocomplete/?q=${nameQuery}`,
            type: "PRIVATE"
        })
    }
}
export default chiefComplaintsAPIAdapter