export type TAgent = {
    id: number,
    admin: number,
    name: string,
    gender: number,
    phone: string,
    station: number,
    role: number
    date_of_birth: string,
    is_active: boolean,
    created_at: string,
    updated_at: string,
}

export type TPatient = {
    id: number,
    admin: number,
    name: string,
    date_of_birth: string,
    location: string,
    is_active: boolean,
    created_at: string,
    updated_at: string,
}

export type TInstrument = {
    id: number,
    admin: number,
    name: string,
    quantity: number,
    station: number,
    is_deleted: boolean
    created_at: string,
    updated_at: string,
}

export type TEvent = {
    id: number
    admin_id: number,
    patient: TPatient,
    agents: TAgent[],
    category: TEventCategory,
    event_status: TEventStatus,
    time: Date,
    is_deleted: boolean,
    created_at: string,
    updated_at: string,
}

export type TAdmin = {
    id: number,
    username: string,
    password: string,
    role: number,
    station: number,
    is_active: boolean,
    created_at: string,
    updated_at: string,
}

export type TRole = {
    id: number,
    role: string
}

export type TStation = {
    id: string,
    name: string,
    location: string,
    is_active: string,
}

export type TEventCategory = string

export type TEventStatus = string


export type TGenderObject = {
    "id": number,
    "gender": string
}

export type TStationObject = {
    "id": number,
    "name": string,
    "location": string,
    "is_active": true
}

export type TAuthObject = {
    email: string,
    token: string,
    permissions: TPermissionID[]
}

export type TRoleObject = {
    id: number,
    role: string
}

export type TPermissionID = 1 | 2 | 3 | 4 | 5 | 6;

export interface ITableColumn<T> {
    id: keyof T;
    label: string;
    type?: "text" | "link" | "gender" | "station" | "role" | "admin";
}