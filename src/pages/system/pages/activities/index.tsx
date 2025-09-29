import { ColumnDef } from "@tanstack/react-table";

import Title from "./components/Title";
import useActivities from "./hooks/useActivites";
import { getDictionary } from "./utils/functions";
import { useUiStore } from "@/store/uiStore";
import DeleteModal from "@/pages/system/pages/activities/components/DeleteModal.tsx";
import ActivityManagement from "@/pages/system/pages/activities/components/activities-table/ActivityManagement.tsx";
import DataTable from "@/components/bjaguar/data-table/DataTable.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import TableActions from "@/pages/system/pages/activities/components/TableActions.tsx";
import Filters from "./components/Filters";

import { ActivityType } from "@/services/interfaces/activities.ts";

const ActivitiesPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const columns: ColumnDef<ActivityType>[] = [
    {
      accessorKey: "name",
      header: dictionary.activityManagement.form.name,
      cell: ({ row }) => <span>{row.getValue("name")}</span>,
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: dictionary.activityManagement.form.description,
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
        const activity = row.original;
        return (
          <TableActions
            activity={activity}
            dictionary={dictionary}
            setSelectedActivity={setSelectedActivity}
            onSheetActionOpenChange={onSheetActionOpenChange}
            onModalDeleteOpenChange={onModalDeleteOpenChange}
          />
        );
      },
    },
  ];

  const {
    loadingSubmit,
    activitiesData,
    activityForm,
    isSheetActionOpen,
    currentPage,
    pageLimit,
    searchFilter,
    selectedActivity,
    setCurrentPage,
    setSelectedActivity,
    handleSubmitActivity,
    setPageLimit,
    deleteModalOpen,
    onModalDeleteOpenChange,
    onSheetActionOpenChange,
    handleDeleteEventFlow,
    handleSearchTermChange,
  } = useActivities();

  return (
    <div>
      <Title />

      <Filters
        dictionary={dictionary}
        searchFilter={searchFilter}
        handleSearchFilterChange={handleSearchTermChange}
        onCreateNew={() => onSheetActionOpenChange(true)}
      />

      <DataTable
        columns={columns}
        data={activitiesData?.data ?? []}
        currentPage={currentPage}
        pageLimit={pageLimit}
        totalCount={activitiesData?.pagination?.total_items ?? 0}
        totalPages={activitiesData?.pagination?.total_pages ?? 1}
        setCurrentPage={setCurrentPage}
        setPageLimit={setPageLimit}
      />

      <ActivityManagement
        open={isSheetActionOpen}
        type={"create"}
        dictionary={dictionary}
        activityForm={activityForm}
        handleSubmitActivity={handleSubmitActivity}
        onOpenChange={onSheetActionOpenChange}
      />
      <DeleteModal
        open={deleteModalOpen}
        selectedActivity={selectedActivity}
        loadingAction={loadingSubmit}
        onOpenChange={onModalDeleteOpenChange}
        dictionary={dictionary}
        handleDeleteEventFlow={handleDeleteEventFlow}
      />
    </div>
  );
};

export default ActivitiesPage;
