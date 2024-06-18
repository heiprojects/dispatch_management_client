import {TPatient} from "../../types/data.ts";


const patientsAPIAdapter = {
    async createPatient(formData: object) {
        console.log("formData", formData)
        return {code: "SUCCESS", data: {}}

    },
    async getPatients(filters: object): Promise<{ code: "SUCCESS" | "ERROR", data: TPatient[] }> {
        console.log("getPatients", filters)
        return {
            code: "SUCCESS", data: []
        }
    },
    async deletePatient({id}: { id: number }) {
        console.log("deleteInstrument", id)
        return {
            code: "SUCCESS", data: {}
        }
    }
}
export default patientsAPIAdapter

