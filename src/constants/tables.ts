import {TAgent, TInstrument, TPatient} from "../types/data.ts";


export const AGENTS_TABLE_COLUMNS: Array<{ id: keyof TAgent, label: string }> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'phone', label: 'Phone'},
    {id: 'station', label: 'Address'},
    {id: 'gender', label: 'Gender'},
    {id: 'admin_id', label: 'Admin ID'},
    {id: 'is_active', label: 'Is Active'},
    {id: 'created_on', label: 'Created On'},
    {id: 'date_of_birth', label: 'Date Of Birth'},
];


export const PATIENTS_TABLE_COLUMNS: Array<{ id: keyof TPatient, label: string }> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'location', label: 'location'},
    {id: 'date_of_birth', label: 'Date of Birth'},
    {id: 'admin_id', label: 'Admin ID'},
    {id: 'created_at', label: 'Created On'},
    {id: 'updated_at', label: 'Updated On'},
];

export const INSTRUMENTS_TABLE_COLUMNS: Array<{ id: keyof TInstrument, label: string }> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'station', label: 'station'},
    {id: 'quantity', label: 'quantity'},
    {id: 'admin_id', label: 'Admin ID'},
    {id: 'created_at', label: 'Created On'},
    {id: 'updated_at', label: 'Updated On'},
]