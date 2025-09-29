import { ColumnDef } from "@tanstack/react-table";
import Title from "./components/Title";
import useProjects from "./hooks/useProjects";
import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "./utils/functions";
import ProjectManagement from "@/pages/administration/pages/projects/pages/list-projects/components/management/ProjectManagement.tsx";
import DataTable from "@/components/bjaguar/data-table/DataTable.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import Filters from "@/pages/administration/pages/projects/pages/list-projects/components/Filters.tsx";
import { ProjectType } from "@/services/interfaces/projects.ts";

const ProjectsPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    isSheetActionOpen,
    generalInfoForm,
    projectsData,
    pageLimit,
    currentPage,
    loadingSubmit,
    searchFilter,
    setCurrentPage,
    setPageLimit,
    handleSubmitGeneralInfoForm,
    handleSelectProjectRow,
    onSheetActionOpenChange,
    handleSearchTermChange,
  } = useProjects();

  const columns: ColumnDef<ProjectType>[] = [
    {
      accessorKey: "name",
      header: dictionary.projectsManagement.form.name,
      cell: ({ row }) => <span>{row.getValue("name")}</span>,
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: dictionary.projectsManagement.form.description,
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
        data={projectsData?.data ?? []}
        loading={loadingSubmit}
        currentPage={currentPage}
        pageLimit={pageLimit}
        totalCount={projectsData?.pagination?.total_items ?? 0}
        totalPages={projectsData?.pagination?.total_pages ?? 1}
        setCurrentPage={setCurrentPage}
        setPageLimit={setPageLimit}
        hoverableRows
        onRowClick={(project: ProjectType) =>
          handleSelectProjectRow(project.id || "")
        }
      />

      <ProjectManagement
        open={isSheetActionOpen}
        dictionary={dictionary}
        generalInfoForm={generalInfoForm}
        handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        onOpenChange={onSheetActionOpenChange}
      />
    </div>
  );
};

export default ProjectsPage;
