import { ColumnDef } from "@tanstack/react-table";

import Title from "./components/Title";
import useTenants from "./hooks/useTenants";
import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "./utils/functions";
import DeleteModal from "@/pages/administration/pages/tenants/components/DeleteModal.tsx";
import TenantManagement from "@/pages/administration/pages/tenants/components/management/TenantManagement.tsx";
import DataTable from "@/components/bjaguar/data-table/DataTable.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import TableActions from "./components/TableActions";
import Filters from "@/pages/administration/pages/tenants/components/Filters.tsx";

import { TenantType } from "@/services/interfaces/tenants.ts";

const TenantsPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    deleteModalOpen,
    selectedTenant,
    loadingTenants,
    generalInfoForm,
    tenantsData,
    rolesForm,
    pageLimit,
    searchFilter,
    currentPage,
    loadingSubmit,
    setCurrentPage,
    setPageLimit,
    setSelectedTenant,
    handleSubmitRolesForm,
    isSheetActionOpen,
    onModalDeleteOpenChange,
    handleDeleteEventFlow,
    handleSearchTermChange,
    onSheetActionOpenChange,
  } = useTenants();

  const columns: ColumnDef<TenantType>[] = [
    {
      accessorKey: "display_name",
      header: dictionary.tenantsManagement.form.name,
      cell: ({ row }) => <span>{row.getValue("display_name")}</span>,
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: dictionary.tenantsManagement.form.description,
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
        const tenant = row.original;
        return (
          <TableActions
            tenant={tenant}
            dictionary={dictionary}
            setSelectedTenant={setSelectedTenant}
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
        data={tenantsData?.data ?? []}
        loading={loadingTenants}
        currentPage={currentPage}
        pageLimit={pageLimit}
        totalCount={tenantsData?.pagination?.total_items ?? 0}
        totalPages={tenantsData?.pagination?.total_pages ?? 1}
        setCurrentPage={setCurrentPage}
        setPageLimit={setPageLimit}
      />

      <TenantManagement
        open={isSheetActionOpen}
        loadingSubmit={loadingSubmit}
        type={"create"}
        generalInfoForm={generalInfoForm}
        dictionary={dictionary}
        handleSubmitRolesForm={handleSubmitRolesForm}
        onOpenChange={onSheetActionOpenChange}
        rolesForm={rolesForm}
      />

      <DeleteModal
        open={deleteModalOpen}
        selectedTenant={selectedTenant}
        loadingAction={loadingSubmit}
        onOpenChange={onModalDeleteOpenChange}
        dictionary={dictionary}
        handleDeleteEventFlow={handleDeleteEventFlow}
      />
    </div>
  );
};

export default TenantsPage;
