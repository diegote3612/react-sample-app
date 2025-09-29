import { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea.tsx";

import { ViewType } from "@/services/interfaces/views";

const DynamicFormSkeleton = () => {
  return (
    <Card className="max-w-xl mx-auto mt-8 bg-card text-card-foreground">
      <form>
        <CardHeader>
          <Skeleton className="h-8 w-1/2 mb-2" />
          <Skeleton className="h-4 w-3/4 mb-4" />
        </CardHeader>
        <CardContent>
          {[1, 2].map((section) => (
            <div key={section} className="mb-6">
              <Skeleton className="h-5 w-1/3 mb-2" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((field) => (
                  <div key={field} className="flex flex-col gap-1">
                    <Skeleton className="h-4 w-2/3 mb-1" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="mt-6 flex justify-end">
            <Skeleton className="h-10 w-32" />
          </div>
        </CardContent>
      </form>
    </Card>
  );
};

interface Props {
  loadingView: boolean;
  viewData?: ViewType;
  styleConfig: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

const DynamicForm = ({ loadingView, viewData, styleConfig }: Props) => {
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [openCollapsibles, setOpenCollapsibles] = useState<
    Record<string, boolean>
  >({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const hideCard = viewData?.hide_show_cards;

  // Data quemada para el combo box
  const comboBoxOptions = [
    { value: "1hab", label: "1 Habitación" },
    { value: "2hab", label: "2 Habitaciones" },
    { value: "3hab", label: "3 Habitaciones" },
    { value: "4hab", label: "4 Habitaciones" },
    { value: "penthouse", label: "Penthouse" },
  ];

  if (loadingView) {
    return <DynamicFormSkeleton />;
  }

  const sorted = [...(viewData?.components ?? [])].sort(
    (a, b) => a.position - b.position,
  );

  /**
   * Toggle a specific collapsible's open state
   */
  const toggleCollapsible = (componentId: string) => {
    setOpenCollapsibles((prev) => ({
      ...prev,
      [componentId]: !prev[componentId],
    }));
  };

  /**
   * Find field configuration by key
   */
  const findFieldByKey = (key: string) => {
    for (const comp of sorted) {
      if (comp.type === "object" && comp.fields) {
        for (const field of comp.fields) {
          const fieldKey = `${comp.id}_${field.field_name}`;
          if (fieldKey === key) {
            return field;
          }
        }
      }
    }
    return null;
  };

  /**
   * Clear error for a specific field
   */
  const clearFieldError = (fieldKey: string) => {
    setFieldErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[fieldKey];
      return newErrors;
    });
  };

  /**
   * Set error for a specific field
   */
  const setFieldError = (fieldKey: string, error: string) => {
    setFieldErrors((prev) => ({
      ...prev,
      [fieldKey]: error,
    }));
  };

  // Handle input changes with validation
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    type: string,
  ) => {
    const { name, value } = e.target;

    const fieldConfig = findFieldByKey(name);
    const maxLength = fieldConfig?.length
      ? parseInt(fieldConfig.length.toString())
      : undefined;

    clearFieldError(name);

    if (maxLength && maxLength > 0 && value.length > maxLength) {
      alert(
        `El campo "${fieldConfig?.display_name}" excede la longitud máxima de ${maxLength} caracteres.`,
      );
      setFieldError(name, `Máximo ${maxLength} caracteres`);

      return;
    }

    if (type === "numeric" || type === "integer") {
      if (/^\d*$/.test(value)) {
        setFormValues((prev) => ({ ...prev, [name]: value }));
      } else {
        setFieldError(name, "Solo se permiten números");
      }
    } else if (type === "float" || type === "decimal") {
      if (/^\d*\.?\d*$/.test(value)) {
        setFormValues((prev) => ({ ...prev, [name]: value }));
      } else {
        setFieldError(name, "Solo se permiten números decimales");
      }
    } else {
      setFormValues((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSelectChange = (value: string, fieldKey: string) => {
    clearFieldError(fieldKey);
    setFormValues((prev) => ({ ...prev, [fieldKey]: value }));
  };

  return (
    <Card className={styleConfig.card}>
      <form>
        <CardHeader className={styleConfig.cardHeader}>
          {sorted.map((comp) => {
            if (comp.type === "title") {
              return (
                <h2 key={comp.id} className={styleConfig.title}>
                  {comp.content}
                </h2>
              );
            }
            if (comp.type === "description") {
              return (
                <p key={comp.id} className={styleConfig.description}>
                  {comp.content}
                </p>
              );
            }
            return null;
          })}
        </CardHeader>

        <CardContent className="space-y-6">
          {sorted.map((comp) => {
            if (comp.type === "object") {
              return (
                <Collapsible
                  key={comp.id}
                  open={openCollapsibles[comp.id] !== false}
                  onOpenChange={() => toggleCollapsible(comp.id)}
                  className="border rounded-md"
                >
                  <div className="flex items-center justify-between p-3 bg-muted/30">
                    <h3 className={styleConfig.objectTitle}>
                      {comp.display_name}
                    </h3>
                    <CollapsibleTrigger asChild>
                      {hideCard && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          type="button"
                        >
                          <ChevronsUpDown className="h-4 w-4" />
                        </Button>
                      )}
                    </CollapsibleTrigger>
                  </div>

                  <CollapsibleContent className="p-3 bg-background">
                    <div className={styleConfig.gridWrapper}>
                      {comp?.fields
                        ?.sort((a, b) => a.position - b.position)
                        .map((field) => {
                          const key = `${comp.id}_${field.field_name}`;
                          const maxLength = field.length
                            ? parseInt(field.length.toString())
                            : undefined;
                          const hasError = fieldErrors[key];

                          return (
                            <div
                              key={field.id}
                              className={`${styleConfig.fieldWrapper} ${
                                field.field_type === "textarea"
                                  ? "md:col-span-3 col-span-full"
                                  : ""
                              }`}
                            >
                              <Label
                                htmlFor={key}
                                className={`${styleConfig.label} ${
                                  hasError ? "text-red-600" : ""
                                }`}
                              >
                                {field.display_name}
                                {maxLength &&
                                  maxLength > 0 &&
                                  ![
                                    "combo_box",
                                    "boolean",
                                    "date",
                                    "time",
                                  ].includes(field.field_type) && (
                                    <span
                                      className={`text-xs ml-1 ${
                                        hasError
                                          ? "text-red-500"
                                          : "text-gray-500"
                                      }`}
                                    >
                                      ({(formValues[key] || "").length}/
                                      {maxLength})
                                    </span>
                                  )}
                              </Label>

                              {field.field_type === "combo_box" && (
                                <Select
                                  value={formValues[key] || ""}
                                  onValueChange={(value) =>
                                    handleSelectChange(value, key)
                                  }
                                  required={field.is_required}
                                >
                                  <SelectTrigger
                                    className={`${styleConfig.input} ${
                                      hasError ? "border-red-500" : ""
                                    }`}
                                  >
                                    <SelectValue placeholder="Seleccionar opción" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {comboBoxOptions.map((option) => (
                                      <SelectItem
                                        key={option.value}
                                        value={option.value}
                                      >
                                        {option.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              )}

                              {field.field_type === "date" && (
                                <div className="relative">
                                  <input
                                    id={key}
                                    name={key}
                                    type="date"
                                    className={`bg-gray-50 border text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${
                                      hasError
                                        ? "border-red-500"
                                        : "border-gray-300"
                                    }`}
                                    placeholder="Select date"
                                    value={formValues[key] || ""}
                                    onChange={(e) =>
                                      handleChange(e, field.field_type)
                                    }
                                    required={field.is_required}
                                  />
                                </div>
                              )}

                              {field.field_type === "time" && (
                                <div className="relative">
                                  <input
                                    id={key}
                                    name={key}
                                    type="time"
                                    className={`bg-gray-50 border text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${
                                      hasError
                                        ? "border-red-500"
                                        : "border-gray-300"
                                    }`}
                                    placeholder="Select time"
                                    value={formValues[key] || ""}
                                    onChange={(e) =>
                                      handleChange(e, field.field_type)
                                    }
                                    required={field.is_required}
                                  />
                                </div>
                              )}

                              {field.field_type === "boolean" && (
                                <label className="inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    name={key}
                                    className="sr-only peer"
                                    checked={formValues[key] === "true"}
                                    onChange={(e) => {
                                      const value = e.target.checked
                                        ? "true"
                                        : "false";
                                      setFormValues((prev) => ({
                                        ...prev,
                                        [key]: value,
                                      }));
                                    }}
                                    required={field.is_required}
                                  />
                                  <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
                                </label>
                              )}

                              {field.field_type === "textarea" && (
                                <div>
                                  <Textarea
                                    id={key}
                                    name={key}
                                    required={field.is_required}
                                    className={`${styleConfig.textarea} ${
                                      hasError ? "border-red-500" : ""
                                    }`}
                                    value={formValues[key] || ""}
                                    onChange={(e) =>
                                      handleChange(e, field.field_type)
                                    }
                                    maxLength={maxLength}
                                  />
                                </div>
                              )}

                              {(field.field_type === "varchar" ||
                                field.field_type === "numeric" ||
                                field.field_type === "integer" ||
                                field.field_type === "float" ||
                                field.field_type === "decimal" ||
                                field.field_type === "uuid") && (
                                <div>
                                  <Input
                                    id={key}
                                    name={key}
                                    required={field.is_required}
                                    className={`${styleConfig.input} ${
                                      hasError ? "border-red-500" : ""
                                    }`}
                                    value={formValues[key] || ""}
                                    onChange={(e) =>
                                      handleChange(e, field.field_type)
                                    }
                                    maxLength={maxLength}
                                  />
                                </div>
                              )}

                              {hasError && (
                                <p className="text-red-600 text-xs mt-1">
                                  {hasError}
                                </p>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              );
            }
            return null;
          })}

          <div className={styleConfig.submitWrapper}>
            {sorted.map((comp) =>
              comp.type === "submit" ? (
                <Button
                  key={comp.id}
                  type="submit"
                  className={styleConfig.submitButton}
                >
                  {comp.content}
                </Button>
              ) : null,
            )}
          </div>
        </CardContent>
      </form>
    </Card>
  );
};

export default DynamicForm;
