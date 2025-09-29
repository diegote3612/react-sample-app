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
import { UseFormReturn } from "react-hook-form";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

// import Pagination from "@/components/ui/pagination";
import EventManagement from "./EventManagement";

import { getDictionary } from "../../utils/functions";
import { useUiStore } from "@/store/uiStore";

import { EventTypeFormDataType } from "../../interfaces/event-types";
import { EventType } from "@/services/interfaces/events.ts";

interface DataTableProps<TData, TValue> {
  loadingEventTypes: boolean;
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  eventTypeForm: UseFormReturn<EventTypeFormDataType>;
  handleSubmitEventTypeForm: (data: EventTypeFormDataType) => void;
  setSelectedEventType: React.Dispatch<React.SetStateAction<EventType | null>>;
  loadingSubmit?: boolean;
  setOpenEventTypeManagment: (open: boolean) => void;
  openEventTypeManagment: boolean;
}

const EventTypesTable = <TData, TValue>({
  loadingEventTypes,
  columns,
  data,
  eventTypeForm,
  handleSubmitEventTypeForm,
  setSelectedEventType,
  loadingSubmit,
  setOpenEventTypeManagment,
  openEventTypeManagment,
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

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between my-4">
        <Input
          id="search-event-type"
          placeholder={dictionary.eventTypesTable.searchEventType}
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="sm:max-w-sm w-full"
        />
        <EventManagement
          type="create"
          dictionary={dictionary}
          eventTypeForm={eventTypeForm}
          handleSubmitEventTypeForm={handleSubmitEventTypeForm}
          setSelectedEventType={setSelectedEventType}
          loadingSubmit={loadingSubmit}
          setOpenEventTypeManagment={setOpenEventTypeManagment}
          openEventTypeManagment={openEventTypeManagment}
        />
      </div>
      {loadingEventTypes ? (
        <Skeleton className="h-[500px] w-full" />
      ) : (
        <div>
          <div className="rounded-md border">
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
                      {dictionary.eventTypesTable.noEventTypes}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          {/* {table.getPageCount() > 1 && <Pagination table={table} />} */}
        </div>
      )}
    </div>
  );
};

export default EventTypesTable;
