import {TAdmin} from "../types/data.ts";
import dateHelper from "../utils/dateHelper.ts";


export const DEFAULT_ADMIN: TAdmin = {
    id: -1,
    name: "",
    email: "",
    role: "",
    station: {
        id: "",
        name: "",
        location: "",
        is_active: ""
    },
    is_active: false,
    created_at: dateHelper.getCurrentDate(),
    updated_at: dateHelper.getCurrentDate()
}