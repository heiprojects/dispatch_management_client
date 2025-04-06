import {TAgent, TEvent, TGenderObject, TInstrument, TPatient} from "./data"

export type TGetAgentsResponse = {
    "count": number,
    "next": string,
    "previous": string,
    "results": TAgent[]
}

export type TGetPatientsResponse = {
    "count": number,
    "next": string,
    "previous": string,
    "results": TPatient[]
}

export type TGetGendersResponse = {
    "count": number,
    "next": number,
    "previous": number,
    "results": TGenderObject[]
}


export type TGetInstrumentsResponse = {
    "count": number,
    "next": string,
    "previous": string,
    "results": TInstrument[]
}


export type TSignInResponse = {
    user_id: number
}

export type TCheckLoggedInResponse = {
    id: number
}

export type TCreateEventRequest = {
    time:string,
    is_deleted: number,
    admin: number,
    patient:number,
    agents: number[],
    chief_complaint: number
}

export type TGetEventsResponse = {
    "count": number,
    "next": string,
    "previous": string,
    "results": TEvent[]
}


export type TCreateAgentRequest = {
    admin: number, // Admin ID
    name: string,
    date_of_birth: string,
    gender: number, // Gender ID
    phone: string,
    is_active: boolean
}

export type TCreatePatientRequest = {
    admin: number, // Admin ID
    name: string,
    location: string,
    date_of_birth: string,
    is_active: boolean
}

export type TCreateInstrumentRequest = {
    admin: number,
    name: string,
    quantity: number,
    is_deleted: boolean,
}

export type TUpdateInstrumentRequest = {
    id: number,
    name: string,
    quantity: number,
    is_deleted: boolean,
}