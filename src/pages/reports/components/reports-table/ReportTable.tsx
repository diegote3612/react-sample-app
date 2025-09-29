import { useState } from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

import Pagination from "@/components/ui/pagination";
import Filters from "./Filters";

import { getDictionary } from "../../utils/functions";
import { useUiStore } from "@/store/uiStore";

interface DataTableProps<TData, TValue> {
  loadingReports: boolean;
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalItems?: number;
  totalPages?: number;
  currentPage?: number;
  handlePageChange: (page: number) => void;
}

const ReportTable = <TData, TValue>({
  loadingReports,
  columns,
  data,
  totalItems,
  totalPages,
  currentPage,
  handlePageChange,
}: DataTableProps<TData, TValue>) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      columnFilters,
    },
  });

  const handleSearchChange = (value: string) => {
    table.getColumn("transaction_id")?.setFilterValue(value);
  };

  const searchValue =
    (table.getColumn("transaction_id")?.getFilterValue() as string) ?? "";

  return (
    <div>
      <Filters searchValue={searchValue} onSearchChange={handleSearchChange} />

      {loadingReports ? (
        <Skeleton className="h-[500px] w-full" />
      ) : (
        <div>
          <div className="border rounded-md">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext(),
                              )}
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          className={
                            cell.column.id === "actions" ? "text-right" : ""
                          }
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      {dictionary.reportsTable.noReports}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          {totalPages && totalPages > 1 && (
            <Pagination
              table={table}
              totalItems={totalItems}
              totalPages={totalPages}
              currentPage={currentPage}
              handlePageChange={handlePageChange}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ReportTable;
