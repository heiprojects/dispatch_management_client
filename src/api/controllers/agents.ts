import {TAgent} from "../../types/data.ts";
import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";


const agentsAPIAdapter = {
    async createAgent(formData: object) {
        console.log("formData", formData)
        return {code: "SUCCESS", data: {}}

    },
    async getAgents(): Promise<CustomApiPostResponse<TAgent[]>> {
        const data = apiRequest<TAgent[]>({method: "GET", data: {}, path: "agents/", type: "PRIVATE"})
        console.log("DATA", data)
        return data
        // return {
        //     code: "SUCCESS", data: [{
        //         id: 1,
        //         name: 'John Doe 1',
        //         phone: '1234567890',
        //         station: '123 Street',
        //         is_active: true,
        //         created_on: dateHelper.getCurrentDate(),
        //         date_of_birth: dateHelper.getCurrentDate(),
        //         gender: "m",
        //         admin_id: 1
        //     },
        //         {
        //             id: 2,
        //             name: 'John Doe 2',
        //             phone: '1234567890',
        //             station: '123 Street',
        //             is_active: true,
        //             created_on: dateHelper.getCurrentDate(),
        //             date_of_birth: dateHelper.getCurrentDate(),
        //             gender: "m",
        //             admin_id: 1
        //         },
        //         {
        //             id: 3,
        //             name: 'John Doe 3',
        //             phone: '1234567890',
        //             station: '123 Street',
        //             is_active: true,
        //             created_on: dateHelper.getCurrentDate(),
        //             date_of_birth: dateHelper.getCurrentDate(),
        //             gender: "m",
        //             admin_id: 1
        //         }]
        // }
    }
}
export default agentsAPIAdapter

