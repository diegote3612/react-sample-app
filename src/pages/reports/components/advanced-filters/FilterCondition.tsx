import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { FilterCondition as FilterConditionType } from "../../interfaces/reports";
import { MOCK_FIELDS } from "../../utils/constants";
import { getOperatorsByFieldType } from "../../utils/functions";

interface FilterConditionProps {
  condition: FilterConditionType;
  onUpdate: (updates: Partial<FilterConditionType>) => void;
  onRemove: () => void;
}

export function FilterCondition({
  condition,
  onUpdate,
  onRemove,
}: FilterConditionProps) {
  const selectedField = MOCK_FIELDS.find((f) => f.value === condition.field);
  const availableOperators = selectedField
    ? getOperatorsByFieldType(selectedField.type)
    : [];

  const handleFieldChange = (field: string) => {
    const fieldConfig = MOCK_FIELDS.find((f) => f.value === field);
    const newOperators = fieldConfig
      ? getOperatorsByFieldType(fieldConfig.type)
      : [];

    onUpdate({
      field,
      operator: newOperators[0]?.value || "eq",
      value: "",
    });
  };

  const needsValueInput = ![
    "is_true",
    "is_false",
    "is_null",
    "not_null",
  ].includes(condition.operator);

  return (
    <div className="relative p-3 bg-white border border-gray-200 rounded-lg space-y-3">
      <Button
        variant="ghost"
        size="sm"
        onClick={onRemove}
        className="absolute top-2 right-2 h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
      >
        <X className="h-3 w-3" />
      </Button>

      <div className="space-y-2 pr-8">
        <div>
          <label className="text-xs font-medium text-gray-700 mb-1 block">
            Field
          </label>
          <Select value={condition.field} onValueChange={handleFieldChange}>
            <SelectTrigger className="w-full h-9 text-sm">
              <SelectValue placeholder="Select field" />
            </SelectTrigger>
            <SelectContent>
              {MOCK_FIELDS.map((field) => (
                <SelectItem
                  key={field.value}
                  value={field.value}
                  className="text-sm"
                >
                  {field.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-700 mb-1 block">
            Operator
          </label>
          <Select
            value={condition.operator}
            onValueChange={(value) => onUpdate({ operator: value as any })} // eslint-disable-line @typescript-eslint/no-explicit-any
          >
            <SelectTrigger className="w-full h-9 text-sm">
              <SelectValue placeholder="Select operator" />
            </SelectTrigger>
            <SelectContent>
              {availableOperators.map((op) => (
                <SelectItem key={op.value} value={op.value} className="text-sm">
                  {op.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {needsValueInput && (
          <div>
            <label className="text-xs font-medium text-gray-700 mb-1 block">
              Value
            </label>
            <Input
              placeholder="Enter value"
              value={condition.value}
              onChange={(e) => onUpdate({ value: e.target.value })}
              className="w-full h-9 text-sm"
            />
          </div>
        )}
      </div>
    </div>
  );
}
