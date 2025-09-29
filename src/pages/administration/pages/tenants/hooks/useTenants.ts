import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { getDictionary } from "../utils/functions";
import { tenantsService } from "@/services/tenants";
import { useUiStore } from "@/store/uiStore";
import { showToast } from "@/utils/functions/toastify";

import {
  GeneralInfoFormDataType,
  RolesFormDataType,
} from "../interfaces/tenants";
import { TenantType } from "@/services/interfaces/tenants";
import { mockRoles } from "../utils/constants";

const useTenants = () => {
  const queryClient = useQueryClient();
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [selectedTenant, setSelectedTenant] = useState<TenantType | null>(null);
  const [searchFilter, setSearchFilter] = useState("");

  /* Pagination */
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageLimit, setPageLimit] = useState(10);

  const [isSheetActionOpen, setIsSheetActionOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const generalInfoFormSchema = z.object({
    id: z.string().optional(),
    display_name: z
      .string()
      .nonempty(dictionary.tenantsManagement.form.errors.displayName),
    description: z
      .string()
      .nonempty(dictionary.tenantsManagement.form.errors.description),
  });

  const rolesSchema = z.object({
    roles: z.array(z.string()).refine((value) => value.some((item) => item), {
      message: dictionary.tenantsManagement.form.errors.roles,
    }),
  });

  const generalInfoForm = useForm<GeneralInfoFormDataType>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      display_name: "",
      description: "",
    },
  });

  const rolesForm = useForm<RolesFormDataType>({
    resolver: zodResolver(rolesSchema),
    defaultValues: {
      roles: [],
    },
  });

  const { isPending: loadingTenants, data: tenantsData } = useQuery({
    queryKey: ["tenants", currentPage],
    queryFn: () => tenantsService.listTenants(currentPage, 10),
  });

  const createTenantMutation = useMutation({
    mutationFn: (data: TenantType) => tenantsService.createTenant(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
      queryClient.invalidateQueries({ queryKey: ["tenants", currentPage] });
      generalInfoForm.reset();
      rolesForm.reset();
      showToast("success", dictionary.toast.createTenant.success);
    },
    onError: (error) => {
      console.error("Error creating tenant:", error);
      showToast("error", dictionary.toast.createTenant.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const updateTenantMutation = useMutation({
    mutationFn: (tenant: TenantType) =>
      tenantsService.updateTenant(tenant?.id ?? "", tenant),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
      queryClient.invalidateQueries({ queryKey: ["tenants", currentPage] });
      showToast("success", dictionary.toast.updateTenant.success);
    },
    onError: (error) => {
      console.error("Error updating tenant:", error);
      showToast("error", dictionary.toast.updateTenant.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (tenantId: string) => tenantsService.deleteTenant(tenantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
      queryClient.invalidateQueries({ queryKey: ["tenants", currentPage] });
      showToast("success", dictionary.toast.deleteTenant.success);
    },
    onError: (error) => {
      console.error("Error deleting tenant:", error);
      showToast("error", dictionary.toast.deleteTenant.error);
    },
    onSettled: () => {
      setDeleteModalOpen(false);
    },
  });

  /**
   * Handle next page navigation.
   */
  const handleNextPage = () => {
    if (
      tenantsData &&
      currentPage < (tenantsData.pagination?.total_pages ?? 1)
    ) {
      setCurrentPage(currentPage + 1);
    }
  };

  /**
   * Handle previous page navigation.
   */
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  /**
   * Handle setting the page limit and resetting to the first page.
   * @param limit - The new page limit to set.
   */
  const handleSetPageLimit = (limit: number) => {
    setPageLimit(limit);
    setCurrentPage(1);
  };

  /**
   * Handle modal action (update|create) open/close.
   */
  const onSheetActionOpenChange = (open: boolean) => {
    setIsSheetActionOpen(open);
    if (!open) {
      setSelectedTenant(null);
      generalInfoForm.reset();
    } else if (!selectedTenant) {
      generalInfoForm.reset({
        name: "",
        description: "",
      });
    }
  };

  /**
   * Handle modal delete open/close.
   */
  const onModalDeleteOpenChange = (open: boolean) => {
    setDeleteModalOpen(open);
  };

  /**
   * Handle delete event flow
   */
  const handleDeleteEventFlow = () => {
    deleteMutation.mutate(selectedTenant?.id || "");
  };

  /**
   * Handle delete activity
   * @param tenantID - activity id
   */
  const handleDeleteActivity = (tenantID: string) => {
    deleteMutation.mutate(tenantID);
  };

  /**
   * Handle search term change.
   * @param term - The new search term.
   */
  const handleSearchTermChange = (term: string) => {
    setSearchFilter((prev) => {
      if (prev !== term) {
        setCurrentPage(1);
      }
      return term;
    });
  };

  /**
   * Handle page change
   * @param page - new page number
   */
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  /**
   * Handle submit roles tenants form
   * @param generalInfoForm - general info form data
   * @param rolesForm - roles tenants form data
   * @param tenant - tenant data
   */
  const handleSubmitRolesForm = (
    generalInfoForm: GeneralInfoFormDataType,
    rolesForm: RolesFormDataType,
    tenant: TenantType | undefined,
  ) => {
    const privileges = mockRoles
      .filter((role) => rolesForm.roles.includes(role.id))
      .map((role) => ({
        permissions: role.permissions,
        role_grantee: role.label,
      }));

    const tenantBody: TenantType = {
      name: tenant ? generalInfoForm.name : uuidv4(),
      display_name: generalInfoForm.display_name,
      description: generalInfoForm.description,
      privileges,
    };

    if (selectedTenant) {
      updateTenantMutation.mutate({
        ...tenantBody,
        id: generalInfoForm.id,
      });
    } else {
      createTenantMutation.mutate(tenantBody);
    }
  };

  /**
   * Handle delete tenant
   * @param tenantId - tenant id
   */
  const handleDeleteTenant = (tenantId: string) => {
    deleteMutation.mutate(tenantId);
  };

  useEffect(() => {
    if (selectedTenant) {
      generalInfoForm.reset({
        display_name: selectedTenant.display_name,
        description: selectedTenant.description,
      });
    }
  }, [selectedTenant]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingTenants,
    tenantsData,
    generalInfoForm,
    rolesForm,
    searchFilter,
    pageLimit,
    isSheetActionOpen,
    deleteModalOpen,
    selectedTenant,
    totalItems: tenantsData?.pagination.total_items,
    totalPages: tenantsData?.pagination.total_pages,
    currentPage,
    loadingSubmit:
      createTenantMutation.isPending ||
      updateTenantMutation.isPending ||
      deleteMutation.isPending,

    /* States Functions */
    setCurrentPage,
    setPageLimit,
    setSelectedTenant,

    /* Functions */
    handleSubmitRolesForm,
    handlePageChange,
    handleDeleteTenant,
    handleNextPage,
    handlePrevPage,
    handleSetPageLimit,
    onSheetActionOpenChange,
    onModalDeleteOpenChange,
    handleDeleteEventFlow,
    handleDeleteActivity,
    handleSearchTermChange,
  };
};

export default useTenants;
