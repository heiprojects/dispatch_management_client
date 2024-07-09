import React, {useState} from 'react';
import CustomTable from "../../../shared/ui-components/CustomTable";
import {TInstrument} from "../../../types/data.ts";
import getInstrumentsStore from "../../../stores/instruments";
import {ComponentThemeWrapper} from "../../../shared/theme";
import {INSTRUMENTS_TABLE_COLUMNS} from "../../../constants/tables.ts";

const InstrumentTable = ComponentThemeWrapper(() => {
    const [order, setOrder] = useState<'asc' | 'desc'>('asc');
    const [orderBy, setOrderBy] = useState<keyof TInstrument>('name');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);


    const handleRequestSort = (property: keyof TInstrument) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handlePageChange = (_: unknown, newPage: number) => {
        if(newPage >= page){
            if ((newPage + 1) * rowsPerPage >= instruments.length && instruments.length < totalRows) {
                getInstrumentsStore().loadMore();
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

    const instruments = getInstrumentsStore().instruments.get()
    const totalRows = getInstrumentsStore().totalRows.get()

    return (
        <CustomTable<TInstrument>
            columns={INSTRUMENTS_TABLE_COLUMNS}
            data={instruments}
            onRequestSort={handleRequestSort}
            order={order}
            orderBy={orderBy}
            totalRows={getInstrumentsStore().totalRows.get()}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            isEditable={true}
            onEditRow={(row: TInstrument) => {
                getInstrumentsStore().showEditInstrumentModal(row)
            }}
            isDeletable={true}
            onDeleteRow={(row:TInstrument) => {
                getInstrumentsStore().deleteInstrument(row.id)
            }}
        />
    );
});

export default InstrumentTable;