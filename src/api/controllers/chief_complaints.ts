import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";
import {TChiefComplaint} from "../../types/data.ts";


const chiefComplaintsAPIAdapter = {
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