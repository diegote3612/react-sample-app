import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

import { useAuthStore } from "@/store/authStore";
import { viewsService } from "@/services/views";

const useOperatorView = () => {
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);

  const { group_id, view_id } = useParams();

  const { isLoading: loadingView, data: viewData } = useQuery({
    queryKey: ["operatorView", group_id, view_id],
    queryFn: async () =>
      viewsService.getViewById(
        selectedTenant?.id || "",
        selectedProject?.id || "",
        group_id || "",
        view_id || "",
      ),
  });

  console.log(viewData);

  const styleConfig = {
    card: "max-w-xl mx-auto mt-8 bg-card text-card-foreground shadow-lg rounded-lg border",
    cardHeader: "space-y-2",
    title: "text-3xl font-bold tracking-tight",
    description: "text-muted-foreground text-base pb-2",
    objectWrapper: "p-4 bg-gray-45 rounded-md border border-border",
    objectTitle: "font-semibold text-lg mb-4 text-blue-400",
    gridWrapper: "grid grid-cols-1 md:grid-cols-3 gap-4",
    fieldWrapper: "flex flex-col gap-1",
    label: "text-sm font-medium",
    input: "rounded-md",
    textarea: "rounded-md w-full border border-gray-300 p-2",
    submitWrapper: "pt-4 flex justify-end",
    submitButton:
      "bg-primary text-primary-foreground hover:bg-primary/90 transition-colors",
  };

  return {
    /* States */
    styleConfig,
    loadingView,
    viewData,

    /* Functions States */
    /* Functions */
  };
};

export default useOperatorView;
