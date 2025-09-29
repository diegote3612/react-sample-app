import { ColumnDef } from "@tanstack/react-table";

import Title from "./components/Title";
import { useUiStore } from "@/store/uiStore";
import useGroupViews from "./hooks/useGroupViews";
import { getDictionary } from "./utils/functions";
import DeleteModal from "@/pages/dynamic-data/pages/group-views/components/DeleteModal.tsx";
import GroupViewManagement from "@/pages/dynamic-data/pages/group-views/components/management/GroupViewManagement.tsx";
import DataTable from "@/components/bjaguar/data-table/DataTable.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import TableActions from "./components/TableActions";
import Filters from "@/pages/dynamic-data/pages/group-views/components/Filters.tsx";

import { GroupViewType } from "@/services/interfaces/group-views.ts";

const GroupViewsPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    deleteModalOpen,
    selectedGroupView,
    currentPage,
    pageLimit,
    searchFilter,
    groupsViewsList,
    isSheetActionOpen,
    loadingSubmit,
    generalInfoForm,
    setCurrentPage,
    setPageLimit,
    setOpenGroupViewManagement,
    setSelectedGroupView,
    onSheetActionOpenChange,
    onModalDeleteOpenChange,
    handleSubmitGeneralInfoForm,
    handleDeleteGroupView,
    handleGroupViewRowClick,
    handleSearchTermChange,
  } = useGroupViews();

  const columns: ColumnDef<GroupViewType>[] = [
    {
      accessorKey: "name",
      header: dictionary.groupViewsManagement.form.name,
      cell: ({ row }) => <span>{row.getValue("name")}</span>,
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: dictionary.groupViewsManagement.form.description,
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
        const groupView = row.original;
        return (
          <TableActions
            groupView={groupView}
            dictionary={dictionary}
            setSelectedGroupView={setSelectedGroupView}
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
        data={groupsViewsList?.data ?? []}
        loading={loadingSubmit}
        currentPage={currentPage}
        pageLimit={pageLimit}
        totalCount={groupsViewsList?.pagination?.total_items ?? 0}
        totalPages={groupsViewsList?.pagination?.total_pages ?? 1}
        setCurrentPage={setCurrentPage}
        setPageLimit={setPageLimit}
        hoverableRows
        onRowClick={(groupView: GroupViewType) =>
          handleGroupViewRowClick(groupView._id || "")
        }
      />

      <GroupViewManagement
        open={isSheetActionOpen}
        type={"create"}
        dictionary={dictionary}
        generalInfoForm={generalInfoForm}
        loadingSubmit={loadingSubmit}
        setOpenGroupViewManagement={setOpenGroupViewManagement}
        handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        onOpenChange={onSheetActionOpenChange}
      />
      <DeleteModal
        open={deleteModalOpen}
        selectedGroupView={selectedGroupView}
        dictionary={dictionary}
        loadingAction={loadingSubmit}
        onOpenChange={onModalDeleteOpenChange}
        handleDeleteGroupView={handleDeleteGroupView}
      />
    </div>
  );
};

export default GroupViewsPage;
