import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Trash } from "lucide-react";

import { getDictionary } from "../../utils/functions";
import { useUiStore } from "@/store/uiStore";
import useAdvancedFilters from "../../hooks/useAdvancedFilters";
import { FilterCondition } from "../advanced-filters/FilterCondition";
import { LogicalOperator } from "@/pages/reports/interfaces/reports.ts";

interface AdvancedFiltersSheetProps {
  children: React.ReactNode;
  onApplyFilters?: (filterData: any) => void; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export function AdvancedFiltersSheet({
  children,
  onApplyFilters,
}: AdvancedFiltersSheetProps) {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    removeGroup,
    filterState,
    groups,
    addGroup,
    addCondition,
    updateCondition,
    updateInterGroupOperator,
    removeCondition,
    updateGroupOperator,
    clearFilters,
    hasFilters,
  } = useAdvancedFilters();

  const handleApplyFilters = () => {
    if (!filterState || !filterState.groups.length) return;

    const filtersPayload = {
      operatorBetweenGroups: filterState.interGroupOperator,
      filters: filterState.groups.map((group) => ({
        operator: group.logicalOperator,
        conditions: group.conditions.map((condition) => ({
          field: condition.field,
          operator: condition.operator,
          value: condition.value,
        })),
      })),
    };

    console.log(
      "📦 Filtros aplicados:",
      JSON.stringify(filtersPayload, null, 2),
    );
    onApplyFilters?.(filterState);
  };

  const handleClearFilters = () => {
    clearFilters();
  };

  //const showOperatorSelect = filterState.conditions.length > 1;

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-[600px] max-w-[90vw] flex flex-col px-4 h-full">
        <SheetHeader className="space-y-1 pb-4 border-b shrink-0">
          <SheetTitle className="text-lg">
            {dictionary.advancedFilters.title}
          </SheetTitle>
          <SheetDescription className="text-sm">
            {dictionary.advancedFilters.description}
          </SheetDescription>
        </SheetHeader>

        <Button onClick={addGroup} className="my-3 self-start">
          Agregar grupo
        </Button>

        <div className="flex-1 min-h-0 py-4">
          <ScrollArea className="h-full">
            <div className="space-y-6 pr-4">
              {groups.map((group, groupIndex) => (
                <div key={group.id}>
                  <div className="border border-gray-300 p-4 rounded-md">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-sm font-semibold mb-2">
                        Grupo {groupIndex + 1}
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeGroup(group.id)}
                        className="text-red-500 hover:text-red-600 px-2"
                      >
                        <Trash></Trash>
                      </Button>
                    </div>

                    {group.conditions.length > 1 && (
                      <div className="mb-3 flex items-center gap-2">
                        <span className="text-xs text-gray-600">
                          Unir condiciones con:
                        </span>
                        <Select
                          value={group.logicalOperator}
                          onValueChange={(val) =>
                            updateGroupOperator(
                              group.id,
                              val as LogicalOperator,
                            )
                          }
                        >
                          <SelectTrigger className="w-[80px] h-7 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AND" className="text-xs">
                              AND
                            </SelectItem>
                            <SelectItem value="OR" className="text-xs">
                              OR
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <div className="space-y-3">
                      {group.conditions.map((condition) => (
                        <FilterCondition
                          key={condition.id}
                          condition={condition}
                          onUpdate={(updates) =>
                            updateCondition(group.id, condition.id, updates)
                          }
                          onRemove={() =>
                            removeCondition(group.id, condition.id)
                          }
                        />
                      ))}
                    </div>

                    <div className="flex justify-center pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addCondition(group.id)}
                        className="h-8 px-4 text-xs border-dashed"
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Agregar filtro
                      </Button>
                    </div>
                  </div>

                  {/* 👇 Mostrar entre grupos */}
                  {groupIndex < groups.length - 1 && (
                    <div className="flex items-center justify-center my-4 gap-2">
                      <span className="text-xs text-gray-600">
                        Unir grupos con:
                      </span>
                      <Select
                        value={filterState.interGroupOperator}
                        onValueChange={(val) =>
                          updateInterGroupOperator(val as LogicalOperator)
                        }
                      >
                        <SelectTrigger className="w-[80px] h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="AND" className="text-xs">
                            AND
                          </SelectItem>
                          <SelectItem value="OR" className="text-xs">
                            OR
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              ))}

              {groups.length === 0 && (
                <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-200 rounded">
                  <p className="text-sm font-medium">No hay grupos aún</p>
                  <p className="text-xs mt-1">
                    Haz clic en "Agregar grupo" para comenzar
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        <SheetFooter className="flex flex-row gap-2 pt-4 border-t shrink-0">
          <Button
            variant="outline"
            onClick={handleClearFilters}
            disabled={!hasFilters}
            className="flex-1"
          >
            Limpiar
          </Button>
          <Button
            onClick={handleApplyFilters}
            disabled={!hasFilters}
            className="flex-1"
          >
            {dictionary.advancedFilters.apply}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
