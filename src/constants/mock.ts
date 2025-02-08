import dateHelper from "../utils/dateHelper.ts";
import {TAgent} from "../types/data.ts";

export const MOCK_AGENT_DATA: TAgent[] = [{
    id: 1,
    name: 'John Doe 1',
    phone: '1234567890',
    is_active: true,
    created_at: dateHelper.getCurrentDate(),
    updated_at: dateHelper.getCurrentDate(),
    date_of_birth: dateHelper.getCurrentDate(),
    gender: 1,
},
    {
        id: 1,
        name: 'John Doe 1',
        phone: '1234567890',
        is_active: true,
        created_at: dateHelper.getCurrentDate(),
        updated_at: dateHelper.getCurrentDate(),
        date_of_birth: dateHelper.getCurrentDate(),
        gender: 1,
    },
    {
        id: 1,
        name: 'John Doe 1',
        phone: '1234567890',
        is_active: true,
        created_at: dateHelper.getCurrentDate(),
        updated_at: dateHelper.getCurrentDate(),
        date_of_birth: dateHelper.getCurrentDate(),
        gender: 1,
    },]

export const MOCK_AGENT_DATA_RESPONSE = {
    code: "SUCCESS", data: [{
        id: 1,
        name: 'John Doe 1',
        phone: '1234567890',
        station: '123 Street',
        is_active: true,
        created_on: dateHelper.getCurrentDate(),
        date_of_birth: dateHelper.getCurrentDate(),
        gender: "m",
        admin: 1
    },
        {
            id: 2,
            name: 'John Doe 2',
            phone: '1234567890',
            station: '123 Street',
            is_active: true,
            created_on: dateHelper.getCurrentDate(),
            date_of_birth: dateHelper.getCurrentDate(),
            gender: "m",
            admin: 1
        },
        {
            id: 3,
            name: 'John Doe 3',
            phone: '1234567890',
            station: '123 Street',
            is_active: true,
            created_on: dateHelper.getCurrentDate(),
            date_of_birth: dateHelper.getCurrentDate(),
            gender: "m",
            admin: 1
        }]
}

