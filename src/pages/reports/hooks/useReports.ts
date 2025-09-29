import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { reportsService } from "@/services/reports";

const useReports = () => {
  /* Pagination */
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { isPending: loadingReports, data: reportsData } = useQuery({
    queryKey: ["reports", currentPage],
    queryFn: () => reportsService.listReports(currentPage, 10),
  });

  /**
   * Handle page change
   * @param page - new page number
   */
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    /* States */
    loadingReports,
    reportsData,
    totalItems: reportsData?.pagination.total_items,
    totalPages: reportsData?.pagination.total_pages,
    currentPage,

    /* Functions */
    handlePageChange,
  };
};

export default useReports;
