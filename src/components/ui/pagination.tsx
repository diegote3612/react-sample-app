import { useEffect, useState } from "react";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "./button";
import { Input } from "./input";
import { Table } from "@tanstack/react-table";
import { useUiStore } from "@/store/uiStore";

interface TablePaginationProps<TData> {
  table: Table<TData>;
  showGoToPage?: boolean;
  showPageInfo?: boolean;
  showNavigationButtons?: boolean;
  className?: string;
  totalItems?: number;
  totalPages?: number;
  currentPage?: number;
  handlePageChange: (page: number) => void;
}

const ln_es = {
  goToPage: "Ir a página:",
  page: "Página",
  of: "de",
};

const ln_en = {
  goToPage: "Go to page:",
  page: "Page",
  of: "of",
};

/**
 * Returns the dictionary structure according to the current language
 * @param language - The language to use
 * @returns The dictionary of the app
 **/
const getDictionary = (language: string) => {
  switch (language) {
    case "es":
      return ln_es;
    case "en":
      return ln_en;
    default:
      return ln_es;
  }
};

const Pagination = <TData,>({
  showGoToPage = true,
  showPageInfo = true,
  showNavigationButtons = true,
  className = "",
  totalPages,
  currentPage,
  handlePageChange,
}: TablePaginationProps<TData>) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);
  const [inputValue, setInputValue] = useState<string>(
    currentPage?.toString() || "1",
  );

  // Update input value when currentPage prop changes
  useEffect(() => {
    setInputValue(currentPage?.toString() || "1");
  }, [currentPage]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setInputValue(value);

    // Only trigger page change if value is valid (not empty and within range)
    const pageNumber = Number(value);
    if (
      value &&
      !isNaN(pageNumber) &&
      pageNumber >= 1 &&
      pageNumber <= (totalPages || 1)
    ) {
      handlePageChange(pageNumber);
    }
  };

  const handleInputBlur = () => {
    // Reset to current page if input is empty or invalid
    if (!inputValue || isNaN(Number(inputValue)) || Number(inputValue) < 1) {
      setInputValue(currentPage?.toString() || "1");
    } else if (totalPages && Number(inputValue) > totalPages) {
      setInputValue(totalPages.toString());
      handlePageChange(totalPages);
    }
  };

  return (
    <div
      className={`flex flex-col sm:flex-row justify-between items-center py-4 ${className}`}
    >
      {showGoToPage && (
        <span className="flex items-center">
          {dictionary.goToPage}
          <Input
            type="number"
            min="1"
            max={totalPages}
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            className="border p-1 rounded w-16 ml-2"
            aria-label={dictionary.goToPage}
          />
        </span>
      )}

      <div className="flex items-center space-x-2">
        {showPageInfo && (
          <span className="flex items-center">
            <div>{dictionary.page}</div>
            <strong className="ml-1">
              {currentPage} {dictionary.of} {totalPages}
            </strong>
          </span>
        )}

        {showNavigationButtons && (
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange((currentPage ?? 0) - 1)}
              disabled={currentPage === 1}
              aria-label="First page"
            >
              <ChevronFirst className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange((currentPage ?? 0) - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange((currentPage ?? 0) + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange(totalPages ?? 0)}
              disabled={currentPage === totalPages}
              aria-label="Last page"
            >
              <ChevronLast className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pagination;
