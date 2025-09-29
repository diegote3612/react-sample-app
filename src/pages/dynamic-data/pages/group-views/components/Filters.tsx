import { useState, useEffect } from "react";
import { Plus, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Language } from "../utils/dictionary/language_en";

interface Props {
  searchFilter: string;
  dictionary: Language;
  handleSearchFilterChange: (term: string) => void;
  onCreateNew: () => void;
}

const Filters = ({
  searchFilter,
  dictionary,
  handleSearchFilterChange,
  onCreateNew,
}: Props) => {
  const [localTerm, setLocalTerm] = useState(searchFilter);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (localTerm !== searchFilter) {
        handleSearchFilterChange(localTerm);
      }
    }, 1000);

    return () => clearTimeout(handler);
  }, [localTerm, handleSearchFilterChange, searchFilter]);

  useEffect(() => {
    setLocalTerm(searchFilter);
  }, [searchFilter]);

  return (
    <div className="flex items-center justify-between gap-4 w-full mb-4">
      <div className="flex items-center max-w-xs w-full bg-white rounded-md border px-2">
        <Search className="mr-2" />
        <Input
          placeholder={dictionary.groupViewsTable.searchGroupView}
          className="border-0 shadow-none focus-visible:ring-0 p-0 bg-transparent"
          value={localTerm}
          onChange={(e) => setLocalTerm(e.target.value)}
        />
      </div>
      <Button id="add-organization-button" onClick={onCreateNew}>
        <Plus />
        {dictionary.groupViewsTable.addGroupView}
      </Button>
    </div>
  );
};

export default Filters;
