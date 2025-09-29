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
import TemplateManagement from "../management/TemplateManagement";

import { getDictionary } from "../../utils/functions";
import { useUiStore } from "@/store/uiStore";

import {
  GeneralInfoFormDataType,
  RolesFormDataType,
} from "../../interfaces/templates";

interface DataTableProps<TData, TValue> {
  loadingTemplates: boolean;
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  rolesForm: UseFormReturn<RolesFormDataType>;
  handleSubmitGeneralInfoForm: (data: GeneralInfoFormDataType) => void;
  handleSubmitRolesForm: (data: RolesFormDataType) => void;
}

const TemplateTable = <TData, TValue>({
  loadingTemplates,
  columns,
  data,
  generalInfoForm,
  rolesForm,
  handleSubmitGeneralInfoForm,
  handleSubmitRolesForm,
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
          id="search-templates"
          placeholder={dictionary.templatesTable.searchTemplate}
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="sm:max-w-sm w-full"
        />
        <TemplateManagement
          type="create"
          dictionary={dictionary}
          generalInfoForm={generalInfoForm}
          rolesForm={rolesForm}
          handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
          handleSubmitRolesForm={handleSubmitRolesForm}
        />
      </div>
      {loadingTemplates ? (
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
                      {dictionary.templatesTable.noTemplates}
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

export default TemplateTable;
