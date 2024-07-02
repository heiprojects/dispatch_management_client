import React, {useState} from 'react';
import CustomTable from "../../../shared/ui-components/CustomTable";
import {TAgent} from "../../../types/data.ts";
import getAgentsStore from "../../../stores/agents";
import {ComponentThemeWrapper} from "../../../shared/theme";
import {AGENTS_TABLE_COLUMNS} from "../../../constants/tables.ts";

const AgentTable = ComponentThemeWrapper(() => {
    const [order, setOrder] = useState<'asc' | 'desc'>('asc');
    const [orderBy, setOrderBy] = useState<keyof TAgent>('name');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const handleRequestSort = (property: keyof TAgent) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handlePageChange = (_: unknown, newPage: number) => {
        if(newPage >= page){
            if ((newPage + 1) * rowsPerPage >= agents.length && agents.length < totalRows) {
                getAgentsStore().loadMore();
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

    const agents = getAgentsStore().agents.get()
    const totalRows = getAgentsStore().totalRows.get()

    return (
        <CustomTable<TAgent>
            columns={AGENTS_TABLE_COLUMNS}
            data={agents}
            onRequestSort={handleRequestSort}
            order={order}
            orderBy={orderBy}
            totalRows={totalRows}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            isEditable={true}
            onEditRow={(row: TAgent) => {
                getAgentsStore().showEditAgentModal(row)
            }}
            isDeactivatable={true}
            onDeactivateRow={(row: TAgent) => {
                getAgentsStore().changeAgentStatus(row)
            }}
        />
    );
});

export default AgentTable;