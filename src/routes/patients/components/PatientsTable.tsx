import React, {useState} from 'react';
import CustomTable from "../../../shared/ui-components/CustomTable";
import {TPatient} from "../../../types/data.ts";
import getPatientsStore from "../../../stores/patients";
import {ComponentThemeWrapper} from "../../../shared/theme";
import {PATIENTS_TABLE_COLUMNS} from "../../../constants/tables.ts";

const PatientTable = ComponentThemeWrapper(() => {
    const [order, setOrder] = useState<'asc' | 'desc'>('asc');
    const [orderBy, setOrderBy] = useState<keyof TPatient>('name');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);



    const handleRequestSort = (property: keyof TPatient) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handlePageChange = (_: unknown, newPage: number) => {
        if(newPage >= page){
            if ((newPage + 1) * rowsPerPage >= patients.length && patients.length < totalRows) {
                getPatientsStore().loadMore();
            }
        }else {
            // action needed when navigating to previous
        }
        setPage(newPage);
    };

    const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const patients = getPatientsStore().patients.get()
    const totalRows = getPatientsStore().totalRows.get()

    return (
        <CustomTable<TPatient>
            columns={PATIENTS_TABLE_COLUMNS}
            data={patients}
            onRequestSort={handleRequestSort}
            order={order}
            orderBy={orderBy}
            totalRows={getPatientsStore().totalRows.get()}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            isEditable={true}
            onEditRow={(row: TPatient) => {
                getPatientsStore().showEditPatientModal(row)
            }}
            isDeactivatable={true}
            onDeactivateRow={(row:TPatient) => {
                getPatientsStore().changePatientStatus(row)
            }}
        />
    );
});

export default PatientTable;