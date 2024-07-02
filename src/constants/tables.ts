import {TAgent, TEvent, TInstrument, TPatient} from "../types/data.ts";


export const AGENTS_TABLE_COLUMNS: Array<{ id: keyof TAgent, label: string }> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'phone', label: 'Phone'},
    {id: 'station', label: 'Address'},
    {id: 'role', label: "Role"},
    {id: 'gender', label: 'Gender'},
    {id: 'admin', label: 'Admin ID'},
    {id: 'is_active', label: 'Is Active'},
    {id: 'created_at', label: 'Created At'},
    {id: 'updated_at', label: 'Updated At'},
    {id: 'date_of_birth', label: 'Date Of Birth'},
];


export const PATIENTS_TABLE_COLUMNS: Array<{ id: keyof TPatient, label: string }> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'location', label: 'location'},
    {id: 'date_of_birth', label: 'Date of Birth'},
    {id: 'admin', label: 'Admin ID'},
    {id: 'created_at', label: 'Created On'},
    {id: 'updated_at', label: 'Updated On'},
];

export const INSTRUMENTS_TABLE_COLUMNS: Array<{ id: keyof TInstrument, label: string }> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'station', label: 'station'},
    {id: 'quantity', label: 'quantity'},
    {id: 'admin', label: 'Admin ID'},
    {id: 'created_at', label: 'Created On'},
    {id: 'updated_at', label: 'Updated On'},
]

export const EVENTS_TABLE_COLUMNS: Array<{ id: keyof TEvent, label: string }> = [
    {id: 'id', label: 'ID'},
    {id: 'admin_id', label: 'Admin ID'},
    {id: 'patient', label: 'Patient'},
    {id: 'agents', label: "Agents"},
    {id: 'category', label: "Category"},
    {id: "event_status", label: "Event Status"},
    {id: 'time', label: "Time"},
    {id: 'is_deleted', label: "Is Deleted"},
    {id: 'created_at', label: 'Created On'},
    {id: 'updated_at', label: 'Updated On'},
]