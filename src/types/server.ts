import {TAdmin, TAgent, TEvent, TGenderObject, TInstrument, TPatient, TRoleObject, TStationObject} from "./data"


export type TApiResponse<T> = {
    data: T,
    status: "ERROR" | "SUCCESS"
}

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


export type TGeRolesResponse = {
    "count": number,
    "next": number,
    "previous": number,
    "results": TRoleObject[]
}

export type TGetAdminsResponse = {
    "count": number,
    "next": number,
    "previous": number,
    "results": TAdmin[]
}

export type TGetInstrumentsResponse = {
    "count": number,
    "next": string,
    "previous": string,
    "results": TInstrument[]
}

export type TGetStationsResponse = {
    "count": number,
    "next": number,
    "previous": number,
    "results": TStationObject[]
}

export type TCreateAgentResponse = TApiResponse<{
    agentID: number
}>


export type TSignInResponse = TApiResponse<{
    token: string
    admin_id: number
}>

export type TCreateEventRequest = {
    time:string,
    is_deleted: number,
    admin: number,
    patient:number,
    category: number,
    event_status: number
}

export type TGetEventsResponse = {
    "count": number,
    "next": string,
    "previous": string,
    "results": TEvent[]
}

export type TUpdateAgentRequest = {
    id: number,
    name: string,
    station: number,
    date_of_birth: string,
    gender: number,
    phone: string
}

export type TUpdatePatientRequest = {
    id: number,
    name: string,
    date_of_birth: string,
    location: string,
}

export type TCreateAgentRequest = {
    admin: number, // Admin ID
    name: string,
    station: number, // Station ID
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
    station: number,
    quantity: number,
    is_deleted: boolean,
}

export type TUpdateInstrumentRequest = {
    id: number,
    name: string,
    station: number,
    quantity: number,
    is_deleted: boolean,
}