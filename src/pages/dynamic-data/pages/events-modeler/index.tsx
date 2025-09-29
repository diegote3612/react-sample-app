import { ColumnDef } from "@tanstack/react-table";

import Title from "./components/Title";
import useEventsFlows from "./hooks/useEventFlows";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import DataTable from "@/components/bjaguar/data-table/DataTable.tsx";
import TableActions from "@/pages/dynamic-data/pages/events-modeler/components/TableActions.tsx";
import DeleteModal from "@/pages/dynamic-data/pages/events-modeler/components/DeleteModal.tsx";
import EventManagement from "@/pages/dynamic-data/pages/events-modeler/components/management/EventManagement.tsx";
import { useUiStore } from "@/store/uiStore.ts";
import { getDictionary } from "./utils/functions";
import Filters from "@/pages/dynamic-data/pages/events-modeler/components/Filters.tsx";

import { EventType } from "@/services/interfaces/events.ts";

const EventsModelerPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);
  const {
    loadingEventFlows,
    loadingSubmit,
    eventFlowsData,
    currentPage,
    pageLimit,
    searchFilter,
    deleteModalOpen,
    isSheetActionOpen,
    generalInfoForm,
    selectedEvent,
    setCurrentPage,
    setPageLimit,
    setSelectedEvent,
    handleEventRowClick,
    onSheetActionOpenChange,
    onModalDeleteOpenChange,
    handleDeleteEventFlow,
    handleSubmitGeneralInfoForm,
    handleSearchTermChange,
  } = useEventsFlows();

  const columns: ColumnDef<EventType>[] = [
    {
      accessorKey: "name",
      header: dictionary.eventsManagement.form.name,
      cell: ({ row }) => <span>{row.getValue("name")}</span>,
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: dictionary.eventsManagement.form.description,
      cell: ({ row }) => {
        const description = row.getValue("description") as string;
        return (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="max-w-sm overflow-hidden text-ellipsis whitespace-nowrap">
                {description}
              </div>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p>{description}</p>
            </TooltipContent>
          </Tooltip>
        );
      },
      enableSorting: true,
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const event = row.original;
        return (
          <TableActions
            event={event}
            dictionary={dictionary}
            setSelectedEvent={setSelectedEvent}
            onSheetActionOpenChange={onSheetActionOpenChange}
            onModalDeleteOpenChange={onModalDeleteOpenChange}
          />
        );
      },
    },
  ];

  return (
    <div>
      <Title />

      <Filters
        searchFilter={searchFilter}
        dictionary={dictionary}
        handleSearchFilterChange={handleSearchTermChange}
        onCreateNew={() => onSheetActionOpenChange(true)}
      />

      <DataTable
        columns={columns}
        data={eventFlowsData?.data ?? []}
        loading={loadingEventFlows}
        currentPage={currentPage}
        pageLimit={pageLimit}
        totalCount={eventFlowsData?.pagination?.total_items ?? 0}
        totalPages={eventFlowsData?.pagination?.total_pages ?? 1}
        setCurrentPage={setCurrentPage}
        setPageLimit={setPageLimit}
        hoverableRows
        onRowClick={(event: EventType) => handleEventRowClick(event._id || "")}
      />

      <EventManagement
        open={isSheetActionOpen}
        dictionary={dictionary}
        generalInfoForm={generalInfoForm}
        loadingSubmit={loadingSubmit}
        type={"create"}
        onOpenChange={onSheetActionOpenChange}
        handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
      />

      <DeleteModal
        open={deleteModalOpen}
        selectedEvent={selectedEvent}
        dictionary={dictionary}
        loadingAction={loadingSubmit}
        onOpenChange={onModalDeleteOpenChange}
        handleDeleteEventFlow={handleDeleteEventFlow}
      />
    </div>
  );
};

export default EventsModelerPage;
