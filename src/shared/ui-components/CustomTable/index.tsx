import {
    Container,
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TableSortLabel,
    TablePagination,
    IconButton
} from '@mui/material';
import {observer} from "mobx-react-lite";
import React from 'react';
import EditIcon from '@mui/icons-material/Edit';
import BlockIcon from '@mui/icons-material/Block';
import DeleteIcon from '@mui/icons-material/Delete';
import Link from '@mui/material/Link';
import i18n from "../../i18n/i18n.ts";
import {ITableColumn} from "../../../types/data.ts";
import getListsStore from "../../../stores/lists";


interface TWithIsActive {
    is_active: boolean;
}

interface TWithIsDeleted {
    is_deleted: boolean;
}

type TWithIsActiveOrDeleted = (TWithIsActive | TWithIsDeleted);

interface CustomTableProps<T extends TWithIsActiveOrDeleted> {
    columns: ITableColumn<T>[];
    data: T[];
    onRequestSort: (property: keyof T) => void;
    order: 'asc' | 'desc';
    orderBy: keyof T;
    totalRows: number;
    page: number;
    rowsPerPage: number;
    onPageChange: (event: unknown, newPage: number) => void;
    onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    isEditable?: boolean;
    onEditRow?: (row: T) => void;
    isDeactivatable?: boolean;
    onDeactivateRow?: (row: T) => void;
    isDeletable?: boolean,
    onDeleteRow?: (row: T) => void
}

const CustomTable = observer(<T extends TWithIsActiveOrDeleted, >({
                                                                      columns,
                                                                      data,
                                                                      onRequestSort,
                                                                      order,
                                                                      orderBy,
                                                                      totalRows,
                                                                      page,
                                                                      rowsPerPage,
                                                                      onPageChange,
                                                                      onRowsPerPageChange,
                                                                      isEditable = false,
                                                                      onEditRow = () => {
                                                                      },
                                                                      isDeactivatable = false,
                                                                      onDeactivateRow = () => {
                                                                      },
                                                                      isDeletable = false,
                                                                      onDeleteRow = () => {
                                                                      },
                                                                  }: CustomTableProps<T>) => {
    const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

    return (
        <Container component="main" maxWidth={false}>
            <Box>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {columns.map((column) => (
                                    <TableCell
                                        key={String(column.id)}
                                        sortDirection={orderBy === column.id ? order : false}
                                    >
                                        <TableSortLabel
                                            active={orderBy === column.id}
                                            direction={orderBy === column.id ? order : 'asc'}
                                            onClick={() => onRequestSort(column.id as keyof T)}
                                            aria-label={`sort by ${column.label}`}
                                        >
                                            {column.label}
                                        </TableSortLabel>
                                    </TableCell>
                                ))}
                                {isEditable && <TableCell>{i18n.get("EDIT_COLUMN")}</TableCell>}
                                {isDeactivatable && <TableCell>{i18n.get("DEACTIVATE_COLUMN")}</TableCell>}
                                {isDeletable && <TableCell>{i18n.get("DELETE_COLUMN")}</TableCell>}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedData.length > 0 ? (
                                paginatedData.map((row, index) => (
                                    <TableRow key={index}>
                                        {columns.map((column) => {
                                                const value = row[column.id]
                                                const isValueNumber = typeof value === "number"
                                                return <TableCell key={String(column.id)}>
                                                    {
                                                        column.type === 'link' ? (
                                                                <Link href={String(row[column.id])} target="_blank"
                                                                      rel="noopener noreferrer">
                                                                    {String(row[column.id])}
                                                                </Link>
                                                            ) :
                                                            column.type === "gender" && isValueNumber ?
                                                                (
                                                                    String(getListsStore().getGenderObject(value).gender)
                                                                )
                                                                : column.type === "station" && isValueNumber ?
                                                                    (
                                                                        String(getListsStore().getStationObject(value).name)
                                                                    )
                                                                    :
                                                                    column.type === "role" && isValueNumber ?
                                                                        (
                                                                            String(getListsStore().getRoleObject(value).role)
                                                                        )
                                                                        :
                                                                        column.type === "admin" && isValueNumber ?
                                                                            (
                                                                                String(getListsStore().getAdminObject(value).username)
                                                                            )
                                                                            : (
                                                                                String(value)
                                                                            )}
                                                </TableCell>
                                            }
                                        )}
                                        {isEditable && (
                                            <TableCell>
                                                <IconButton onClick={(event) => {
                                                    event.preventDefault()
                                                    onEditRow(row)
                                                }}>
                                                    <EditIcon/>
                                                </IconButton>
                                            </TableCell>
                                        )}
                                        {isDeactivatable && 'is_active' in row ? (
                                            <TableCell>
                                                <IconButton onClick={(event) => {
                                                    event.preventDefault()
                                                    onDeactivateRow(row)
                                                }}>
                                                    <BlockIcon color={row.is_active ? "error" : "success"}/>
                                                </IconButton>
                                            </TableCell>
                                        ) : null}
                                        {isDeletable ? (
                                            <TableCell>
                                                <IconButton onClick={(event) => {
                                                    event.preventDefault()
                                                    onDeleteRow(row)
                                                }}>
                                                    <DeleteIcon color={"warning"}/>
                                                </IconButton>
                                            </TableCell>
                                        ) : null}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={columns.length + (isEditable ? 1 : 0) + (isDeactivatable ? 1 : 0)}
                                        align="center">
                                        {i18n.get("NO_DATA_AVAILABLE")}
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[5, 10]}
                    component="div"
                    count={totalRows}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={onPageChange}
                    onRowsPerPageChange={onRowsPerPageChange}
                    labelRowsPerPage={i18n.get("ROWS_PER_PAGE")}
                />
            </Box>
        </Container>
    );
});

export default CustomTable;