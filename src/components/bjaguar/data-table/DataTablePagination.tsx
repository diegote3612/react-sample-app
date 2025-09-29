import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface DataTablePaginationProps {
  currentPage: number;
  pageLimit: number;
  totalCount: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  setPageLimit: (limit: number) => void;
  loading?: boolean;
  currentCount: number;
}

const DataTablePagination = ({
  loading,
  currentPage,
  pageLimit,
  totalCount,
  totalPages,
  setCurrentPage,
  setPageLimit,
}: DataTablePaginationProps) => {
  const from = totalCount === 0 ? 0 : (currentPage - 1) * pageLimit + 1;
  const to = Math.min(currentPage * pageLimit, totalCount);

  return (
    <div className="flex items-center justify-end py-4 bg-white rounded-b-md border-neutral-100 border px-4 space-x-4">
      <div className="flex items-center space-x-2 mr-10">
        <span className="text-sm text-muted-foreground">Filas por página:</span>
        <Select
          value={String(pageLimit)}
          onValueChange={(value) => setPageLimit(Number(value))}
          disabled={loading}
        >
          <SelectTrigger className="w-[70px] h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[5, 10, 20].map((limit) => (
              <SelectItem key={limit} value={String(limit)}>
                {limit}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="text-sm text-muted-foreground text-center">
        {loading ? (
          <Skeleton className="w-24 h-4 mx-auto" />
        ) : (
          `${from}-${to} de ${totalCount}`
        )}
      </div>
      <div className="space-x-2 flex">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1 || loading}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage >= totalPages || loading}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default DataTablePagination;
