import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { AdvancedFiltersSheet } from "./AdvancedFiltersSheet";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

import { Filter } from "lucide-react";
import DownloadButton from "@/pages/reports/components/reports-table/DownloadButton.tsx";

interface FiltersProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

const Filters = ({ searchValue, onSearchChange }: FiltersProps) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  return (
    <div className="flex flex-col justify-between my-4 sm:flex-row gap-2">
      <Input
        id="search-reports"
        placeholder={dictionary.filters.searchReport}
        value={searchValue}
        onChange={(event) => onSearchChange(event.target.value)}
        className="w-full sm:max-w-sm"
      />
      <div className="flex flex-row items-center gap-2">
        <DownloadButton></DownloadButton>
        <AdvancedFiltersSheet>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={16} />
            {dictionary.filters.advancedFilters}
          </Button>
        </AdvancedFiltersSheet>
      </div>
    </div>
  );
};

export default Filters;
