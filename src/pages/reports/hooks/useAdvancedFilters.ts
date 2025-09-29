import { useState, useCallback } from "react";
import { FilterCondition, LogicalOperator } from "../interfaces/reports";

interface FilterState {
  id: string;
  logicalOperator: LogicalOperator;
  conditions: FilterCondition[];
}

interface GroupedFilterState {
  groups: FilterState[];
  interGroupOperator: LogicalOperator;
}

const useAdvancedFilters = () => {
  const [filterState, setFilterState] = useState<GroupedFilterState>({
    groups: [],
    interGroupOperator: "AND",
  });

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const addGroup = useCallback(() => {
    const newGroup: FilterState = {
      id: generateId(),
      logicalOperator: "AND",
      conditions: [],
    };

    setFilterState((prev) => ({
      ...prev,
      groups: [...prev.groups, newGroup],
    }));
  }, []);

  const removeGroup = (groupId: string) => {
    setFilterState((prev) => ({
      ...prev,
      groups: prev.groups.filter((group) => group.id !== groupId),
    }));
  };

  const addCondition = useCallback(
    (groupId: string, condition?: Partial<FilterCondition>) => {
      const newCondition: FilterCondition = {
        id: generateId(),
        field: condition?.field || "",
        operator: condition?.operator || "eq",
        value: condition?.value || "",
      };

      setFilterState((prev) => ({
        ...prev,
        groups: prev.groups.map((group) =>
          group.id === groupId
            ? {
                ...group,
                conditions: [...group.conditions, newCondition],
              }
            : group,
        ),
      }));
    },
    [],
  );

  const updateCondition = useCallback(
    (
      groupId: string,
      conditionId: string,
      updates: Partial<FilterCondition>,
    ) => {
      setFilterState((prev) => ({
        ...prev,
        groups: prev.groups.map((group) =>
          group.id === groupId
            ? {
                ...group,
                conditions: group.conditions.map((c) =>
                  c.id === conditionId ? { ...c, ...updates } : c,
                ),
              }
            : group,
        ),
      }));
    },
    [],
  );

  const removeCondition = useCallback(
    (groupId: string, conditionId: string) => {
      setFilterState((prev) => ({
        ...prev,
        groups: prev.groups.map((group) =>
          group.id === groupId
            ? {
                ...group,
                conditions: group.conditions.filter(
                  (c) => c.id !== conditionId,
                ),
              }
            : group,
        ),
      }));
    },
    [],
  );

  const updateGroupOperator = useCallback(
    (groupId: string, operator: LogicalOperator) => {
      setFilterState((prev) => ({
        ...prev,
        groups: prev.groups.map((group) =>
          group.id === groupId
            ? { ...group, logicalOperator: operator }
            : group,
        ),
      }));
    },
    [],
  );

  const hasFilters = filterState.groups.some((g) => g.conditions.length > 0);

  /* const updateOperator = useCallback((operator: LogicalOperator) => {
    setFilterState((prev) => ({
      ...prev,
      logicalOperator: operator,
    }));
  }, []);*/

  const updateInterGroupOperator = useCallback((operator: LogicalOperator) => {
    setFilterState((prev) => ({
      ...prev,
      interGroupOperator: operator,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilterState({ groups: [], interGroupOperator: "AND" });
  }, []);

  const evaluateFilters = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (data: any[]): any[] => {
      if (!hasFilters) return data;

      return data.filter((item) => {
        return filterState.groups.some((group) => {
          const match = group.conditions.map((condition) => {
            const fieldValue = item[condition.field];
            const conditionValue = condition.value;

            switch (condition.operator) {
              case "eq":
                return fieldValue === conditionValue;
              case "neq":
                return fieldValue !== conditionValue;
              case "contains":
                return String(fieldValue)
                  .toLowerCase()
                  .includes(String(conditionValue).toLowerCase());
              case "gt":
                return Number(fieldValue) > Number(conditionValue);
              case "lt":
                return Number(fieldValue) < Number(conditionValue);
              case "is_null":
                return fieldValue == null;
              case "not_null":
                return fieldValue != null;
              default:
                return true;
            }
          });

          return group.logicalOperator === "AND"
            ? match.every(Boolean)
            : match.some(Boolean);
        });
      });
    },
    [filterState.groups], // eslint-disable-line react-hooks/exhaustive-deps
  );

  return {
    filterState,
    removeGroup,
    groups: filterState.groups,
    addGroup,
    updateInterGroupOperator,
    addCondition,
    updateCondition,
    removeCondition,
    updateGroupOperator,
    clearFilters,
    evaluateFilters,
    hasFilters,
  };
};

export default useAdvancedFilters;
