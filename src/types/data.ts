export type TAgent = {
    id: number,
    name: string,
    gender: number,
    phone: string,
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
    time: string,
    admin: number,
    patient: TPatient,
    agents: TAgent[],
    chief_complaint: TChiefComplaint,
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

export type TAuthObject = {
    email: string,
    token: string,
    permissions: TPermissionID[]
}

export type TRoleObject = {
    id: number,
    role: string
}

export type TChiefComplaint = {
    id: number,
    type: string
}

export type TPermissionID = 1 | 2 | 3 | 4 | 5 | 6;

export interface ITableColumn<T> {
    id: keyof T;
    label: string;
    type?: "text" | "link" | "gender" | "station" | "role" | "admin";
}