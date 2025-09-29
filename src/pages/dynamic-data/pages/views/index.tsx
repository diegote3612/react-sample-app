import { ColumnDef } from "@tanstack/react-table";

import Title from "./components/Title";
import { useUiStore } from "@/store/uiStore";
import useViews from "./hooks/useViews";
import { getDictionary } from "./utils/functions";
import DeleteModal from "@/pages/dynamic-data/pages/views/components/DeleteModal.tsx";
import ViewManagement from "@/pages/dynamic-data/pages/views/components/management/ViewManagement.tsx";
import DataTable from "@/components/bjaguar/data-table/DataTable.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import TableActions from "./components/TableActions";
import Filters from "@/pages/dynamic-data/pages/views/components/Filters.tsx";

import { ViewType } from "@/services/interfaces/views.ts";

const ViewsPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    deleteModalOpen,
    viewsList,
    loadingSubmit,
    generalInfoForm,
    currentPage,
    pageLimit,
    group_id,
    searchFilter,
    isSheetActionOpen,
    selectedView,
    setOpenViewManagement,
    setSelectedView,
    setCurrentPage,
    setPageLimit,
    handleSubmitGeneralInfoForm,
    handleDeleteView,
    onModalDeleteOpenChange,
    onSheetActionOpenChange,
    handleViewRowClick,
    handleSearchTermChange,
  } = useViews();

  const columns: ColumnDef<ViewType>[] = [
    {
      accessorKey: "name",
      header: dictionary.viewsManagement.form.name,
      cell: ({ row }) => <span>{row.getValue("name")}</span>,
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: dictionary.viewsManagement.form.description,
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
            view={groupView}
            dictionary={dictionary}
            setSelectedView={setSelectedView}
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
        data={viewsList?.data ?? []}
        loading={loadingSubmit}
        currentPage={currentPage}
        pageLimit={pageLimit}
        totalCount={viewsList?.pagination?.total_items ?? 0}
        totalPages={viewsList?.pagination?.total_pages ?? 1}
        setCurrentPage={setCurrentPage}
        setPageLimit={setPageLimit}
        hoverableRows
        onRowClick={(view: ViewType) =>
          handleViewRowClick(group_id || "", view._id || "")
        }
      />

      <ViewManagement
        open={isSheetActionOpen}
        type={"create"}
        dictionary={dictionary}
        generalInfoForm={generalInfoForm}
        setOpenViewManagement={setOpenViewManagement}
        handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        onOpenChange={onSheetActionOpenChange}
      />

      <DeleteModal
        open={deleteModalOpen}
        selectedView={selectedView}
        dictionary={dictionary}
        loadingAction={loadingSubmit}
        onOpenChange={onModalDeleteOpenChange}
        handleDeleteView={handleDeleteView}
      />
    </div>
  );
};

export default ViewsPage;
