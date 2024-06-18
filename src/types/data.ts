export type TAgent = {
    id: number,
    admin_id: number,
    name: string,
    gender: TGender,
    phone: string,
    station: string,
    date_of_birth: string,
    is_active: boolean,
    created_on: string,
}

export type TPatient = {
    id: number,
    admin_id: number,
    name: string,
    date_of_birth: string,
    location: string,
    created_at: string,
    updated_at: string,
}

export type TInstrument = {
    id: number,
    admin_id: number,
    name: string,
    quantity: number,
    station: string,
    is_deleted: boolean
    created_at: string,
    updated_at: string,
}

export type TEvent = {
    id: string,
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
    name: string,
    email: string,
    role: TRole,
    station: TStation,
    is_active: boolean,
    created_at: string,
    updated_at: string,
}

export type TRole = string

export type TStation = {
    id: string,
    name: string,
    location: string,
    is_active: string,
}

export type TEventCategory = string

export type TEventStatus = string

export type TGender = "m" | "f" | ""

export type TAuthObject = {
    email: string,
    token: string,
    permissions: TPermissionID[]
}

export type TPermissionID = 1 | 2 | 3 | 4 | 5 | 6;