import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  RowSelectionState,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EventType } from "@/services/interfaces/events";
import { Language } from "../../../utils/dictionary/language_en";
import { getEventsTableColumns } from "../../../utils/functions";
import { useEffect, useMemo, useState } from "react";

interface EventsTableProps {
  data?: EventType[];
  selectedFlows: EventType[] | null;
  setSelectedFlows: (flows: EventType[]) => void;
  dictionary: Language;
  loading?: boolean;
}

const EventsTable: React.FC<EventsTableProps> = ({
  data = [],
  selectedFlows,
  setSelectedFlows,
  dictionary,
  loading = false,
}) => {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const columns = useMemo(
    () => getEventsTableColumns(dictionary),
    [dictionary],
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      rowSelection,
    },
  });

  // Sync selectedFlows with rowSelection
  useEffect(() => {
    const selected = table
      .getSelectedRowModel()
      .rows.map((row) => row.original);
    setSelectedFlows(selected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowSelection]);

  useEffect(() => {
    if (!selectedFlows || selectedFlows.length === 0) return;

    const currentIds = Object.keys(rowSelection);
    const desiredIds = selectedFlows
      .map((flow) => {
        const row = table
          .getRowModel()
          .rows.find((r) => r.original._id === flow._id);
        return row?.id;
      })
      .filter(Boolean);

    const isSameSelection =
      currentIds.length === desiredIds.length &&
      desiredIds.every((id) => currentIds.includes(id!));

    if (!isSameSelection) {
      const newSelection: RowSelectionState = {};
      desiredIds.forEach((id) => {
        if (id) newSelection[id] = true;
      });
      setRowSelection(newSelection);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFlows, table.getRowModel().rows]);

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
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
                <TableCell colSpan={columns.length} className="text-center">
                  No events found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default EventsTable;
