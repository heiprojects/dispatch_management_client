import React, {useState} from 'react';
import CustomTable from "../../../shared/ui-components/CustomTable";
import {TEvent} from "../../../types/data.ts";
import getEventsStore from "../../../stores/events";
import {ComponentThemeWrapper} from "../../../shared/theme";
import {EVENTS_TABLE_COLUMNS} from "../../../constants/tables.ts";

const EventTable = ComponentThemeWrapper(() => {
    const [order, setOrder] = useState<'asc' | 'desc'>('asc');
    const [orderBy, setOrderBy] = useState<keyof TEvent>('category');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);


    const handleRequestSort = (property: keyof TEvent) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handlePageChange = (_: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const events = getEventsStore().events.get()

    return (
        <CustomTable<TEvent>
            columns={EVENTS_TABLE_COLUMNS}
            data={events}
            onRequestSort={handleRequestSort}
            order={order}
            orderBy={orderBy}
            totalRows={0}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            isEditable={true}
            onEditRow={(row: TEvent) => {
                getEventsStore().showEditEventModal(row)
            }}
            isDeletable={true}
            onDeleteRow={(row: TEvent) => {
                getEventsStore().deleteEvent(row)
            }}
        />
    );
});

export default EventTable;