import {ITableColumn, TAgent, TEvent, TInstrument, TPatient} from "../types/data.ts";


export const AGENTS_TABLE_COLUMNS: Array<ITableColumn<TAgent>> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'phone', label: 'Phone'},
    {id: 'gender', label: 'Gender', type: "gender"},
    {id: 'station', label: 'Station', type: "station"},
    {id: 'date_of_birth', label: 'Date Of Birth'},
    {id: 'role', label: "Role", type: "role"},
    {id: 'admin', label: 'Admin', type: "admin"},
    {id: 'created_at', label: 'Added At'},
];


export const PATIENTS_TABLE_COLUMNS: Array<ITableColumn<TPatient>> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'location', label: 'location', type: "link"},
    {id: 'date_of_birth', label: 'Date of Birth'},
    {id: 'admin', label: 'Admin ID', type: "admin"},
    {id: 'created_at', label: 'Created On'},
    {id: 'updated_at', label: 'Updated On'},
];

export const INSTRUMENTS_TABLE_COLUMNS: Array<ITableColumn<TInstrument>> = [
    {id: 'id', label: 'ID'},
    {id: 'name', label: 'Name'},
    {id: 'station', label: 'station', type: "station"},
    {id: 'quantity', label: 'quantity'},
    {id: 'admin', label: 'Admin', type: "admin"},
    {id: 'updated_at', label: 'Updated On'},
]

export const EVENTS_TABLE_COLUMNS: Array<ITableColumn<TEvent>> = [
    {id: 'id', label: 'ID'},
    {id: 'admin', label: 'Admin ID', type: "admin"},
    {id: 'patient', label: 'Patient'},
    // {id: 'agents', label: "Agents"},
    {id: 'category', label: "Category"},
    {id: "event_status", label: "Event Status"},
    {id: 'time', label: "Time"},
    {id: 'is_deleted', label: "Is Deleted"},
    {id: 'created_at', label: 'Created On'},
    {id: 'updated_at', label: 'Updated On'},
]