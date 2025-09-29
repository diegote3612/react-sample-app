import { useState } from "react";
import { ArrowDownSquare } from "lucide-react";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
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
import DataTablePagination from "./DataTablePagination";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  loading?: boolean;
  currentPage: number;
  pageLimit: number;
  totalCount: number;
  totalPages: number;
  hoverableRows?: boolean;
  setCurrentPage: (page: number) => void;
  setPageLimit: (limit: number) => void;
  onRowClick?: (rowData: TData) => void;
}

const DataTable = <TData, TValue>({
  columns,
  data,
  loading,
  currentPage,
  pageLimit,
  totalCount,
  totalPages,
  hoverableRows = false,
  setCurrentPage,
  setPageLimit,
  onRowClick,
}: DataTableProps<TData, TValue>) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      <div className="border-neutral-100 border-1 border-b-0 rounded-t-md rounded-b-none overflow-x-auto">
        <Table className="min-w-full">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={
                      "font-semibold whitespace-nowrap" +
                      (header.column.getCanSort() ? " select-none" : "")
                    }
                  >
                    {header.isPlaceholder ? null : (
                      <span
                        className={
                          "flex items-center gap-1 w-fit" +
                          (header.column.getCanSort() ? " cursor-pointer" : "")
                        }
                        onClick={
                          header.column.getCanSort()
                            ? header.column.getToggleSortingHandler()
                            : undefined
                        }
                        tabIndex={header.column.getCanSort() ? 0 : -1}
                        role={header.column.getCanSort() ? "button" : undefined}
                        style={{ userSelect: "none" }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        {header.column.getCanSort() && (
                          <ArrowDownSquare
                            size={16}
                            className={
                              header.column.getIsSorted()
                                ? "text-primary ml-1"
                                : "text-muted-foreground ml-1"
                            }
                          />
                        )}
                      </span>
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: pageLimit }).map((_, idx) => (
                <TableRow key={idx} className="h-12">
                  {columns.map((_, colIdx) => (
                    <TableCell key={colIdx} className="whitespace-nowrap">
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className={
                    (hoverableRows
                      ? "hover:bg-neutral-100 cursor-pointer "
                      : "hover:bg-transparent ") + "h-12"
                  }
                  onClick={
                    hoverableRows && onRowClick
                      ? () => onRowClick(row.original)
                      : undefined
                  }
                  style={hoverableRows ? { cursor: "pointer" } : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="whitespace-nowrap">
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
                  No hay datos disponibles
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination
        currentPage={currentPage}
        pageLimit={pageLimit}
        totalCount={totalCount}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        setPageLimit={setPageLimit}
        loading={loading}
        currentCount={data.length}
      />
    </div>
  );
};

export default DataTable;
