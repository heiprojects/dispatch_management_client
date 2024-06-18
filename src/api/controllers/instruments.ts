import {TInstrument} from "../../types/data.ts";


const instrumentsAPIAdapter = {
    async createInstrument(formData: object) {
        console.log("formData", formData)
        return {code: "SUCCESS", data: {}}

    },
    async getInstruments(filters: object): Promise<{ code: "SUCCESS" | "ERROR", data: TInstrument[] }> {
        console.log("getInstruments", filters)
        return {
            code: "SUCCESS", data: []
        }
    },
    async deleteInstrument({id}:{id: number}) {
        console.log("deleteInstrument", id)
        return {
            code: "SUCCESS", data: {}
        }
    }
}
export default instrumentsAPIAdapter

