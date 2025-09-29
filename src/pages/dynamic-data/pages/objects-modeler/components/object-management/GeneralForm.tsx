import { UseFormReturn } from "react-hook-form";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SheetFooter } from "@/components/ui/sheet";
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
import { Switch } from "@/components/ui/switch";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

import { GeneralFormDataType, Step } from "../../interfaces/objectModeler";
import { columnDataTypes } from "../../utils/constants";
import { ChevronsUpDown, Plus, Trash } from "lucide-react";

interface Props {
  generalForm: UseFormReturn<GeneralFormDataType>;
  setSelectedStep: (step: Step) => void;
  handleSubmitGeneralForm: (data: GeneralFormDataType) => void;
}

const GeneralForm = ({
  generalForm,
  setSelectedStep,
  handleSubmitGeneralForm,
}: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [openCollapsibles, setOpenCollapsibles] = useState<
    Record<number, boolean>
  >({});
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  /**
   * Toggle a specific collapsible's open state
   */
  const toggleCollapsible = (index: number) => {
    setOpenCollapsibles((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  /**
   * Add a new column to the form
   */
  const addColumn = () => {
    const columns = generalForm.getValues("columns") || [];
    if (columns.length > 0) {
      const lastIndex = columns.length - 1;
      const last = columns[lastIndex];
      let hasError = false;

      // Regular expression to allow only letters, numbers, and underscore
      const validNameRegex = /^[a-zA-Z0-9_]+$/;

      if (!last.name?.trim()) {
        generalForm.setError(`columns.${lastIndex}.name`, {
          type: "manual",
          message: dictionary.objectManagement.generalForm.errors.columnName,
        });
        hasError = true;
      } else if (!validNameRegex.test(last.name.trim())) {
        generalForm.setError(`columns.${lastIndex}.name`, {
          type: "manual",
          message:
            dictionary.objectManagement.generalForm.errors.specialCharacters ||
            "Only letters, numbers, and underscore (_) are allowed",
        });
        hasError = true;
      }

      if (!last.display_name?.trim()) {
        generalForm.setError(`columns.${lastIndex}.display_name`, {
          type: "manual",
          message: dictionary.objectManagement.generalForm.errors.displayName,
        });
        hasError = true;
      } else if (
        !/^[A-Z]/.test(last.display_name.trim()) ||
        !/^[A-Za-z\s]+$/.test(last.display_name.trim())
      ) {
        generalForm.setError(`columns.${lastIndex}.display_name`, {
          type: "manual",
          message:
            dictionary.objectManagement.generalForm.errors
              .specialCharactersCapital ||
            "Only letters, numbers, and underscore (_) are allowed",
        });
        hasError = true;
      }

      if (!last.data_type?.trim()) {
        generalForm.setError(`columns.${lastIndex}.data_type`, {
          type: "manual",
          message: dictionary.objectManagement.generalForm.errors.type,
        });
        hasError = true;
      }

      // Si el tipo requiere length/precision y está vacío
      const typeObj = columnDataTypes.find((t) => t.id === last.data_type);
      if (
        typeObj?.hasLengthOrPrecision &&
        (!last.length?.toString().trim() ||
          last.length?.toString().trim() === "0")
      ) {
        generalForm.setError(`columns.${lastIndex}.length`, {
          type: "manual",
          message:
            dictionary.objectManagement.generalForm.errors.length ||
            "Length/Precision is required and must be greater than 0",
        });
        hasError = true;
      }

      if (hasError) return;
    }

    generalForm.setValue("columns", [
      ...columns,
      {
        id: `column-${columns.length + 1}`,
        name: "",
        data_type: "varchar",
        display_name: "",
        is_primary_key: false,
        is_foreign_key: false,
        length: "",
        hide_column: false,
      },
    ]);

    // Cierra todas y abre solo la nueva
    setOpenCollapsibles({
      [columns.length]: true,
    });
  };

  /**
   * Remove a column from the form
   */
  const removeColumn = (index: number) => {
    const columns = generalForm.getValues("columns") || [];
    const newColumns = columns.filter((_, i) => i !== index);
    generalForm.setValue("columns", newColumns);

    // Clean up the openCollapsibles state
    const newOpenCollapsibles = { ...openCollapsibles };
    delete newOpenCollapsibles[index];

    // Adjust remaining keys to reflect new indices
    const adjustedOpenCollapsibles: Record<number, boolean> = {};
    Object.keys(newOpenCollapsibles).forEach((key) => {
      const numKey = parseInt(key);
      if (numKey > index) {
        adjustedOpenCollapsibles[numKey - 1] = newOpenCollapsibles[numKey];
      } else {
        adjustedOpenCollapsibles[numKey] = newOpenCollapsibles[numKey];
      }
    });

    setOpenCollapsibles(adjustedOpenCollapsibles);
  };

  /**
   * Validate all columns before allowing form submission
   */
  const validateAllColumns = (): boolean => {
    const columns = generalForm.getValues("columns") || [];
    const objectName = generalForm.getValues("name");
    let hasErrors = false;

    // Regular expression to allow only letters, numbers, and underscore
    const validNameRegex = /^[a-zA-Z0-9_]+$/;

    columns.forEach((column, index) => {
      // Clear previous errors for this column
      generalForm.clearErrors(`columns.${index}.name`);
      generalForm.clearErrors(`columns.${index}.display_name`);
      generalForm.clearErrors(`columns.${index}.data_type`);
      generalForm.clearErrors(`columns.${index}.length`);
      // Validate name
      if (!column.name?.trim()) {
        generalForm.setError(`columns.${index}.name`, {
          type: "manual",
          message: dictionary.objectManagement.generalForm.errors.columnName,
        });
        hasErrors = true;
      } else if (
        !validNameRegex.test(column.name.trim()) ||
        column.name.includes(" ")
      ) {
        generalForm.setError(`columns.${index}.name`, {
          type: "manual",
          message:
            dictionary.objectManagement.generalForm.errors.specialCharacters ||
            "Only letters, numbers, and underscore (_) are allowed",
        });
        hasErrors = true;
      }

      // Validate display_name
      if (!column.display_name?.trim()) {
        generalForm.setError(`columns.${index}.display_name`, {
          type: "manual",
          message: dictionary.objectManagement.generalForm.errors.displayName,
        });
        hasErrors = true;
      } else if (
        !/^[A-Z]/.test(column.display_name.trim()) ||
        !/^[A-Za-z\s]+$/.test(column.display_name.trim())
      ) {
        generalForm.setError(`columns.${index}.display_name`, {
          type: "manual",
          message:
            dictionary.objectManagement.generalForm.errors
              .specialCharactersCapital ||
            "Only letters, numbers, and underscore (_) are allowed",
        });
        hasErrors = true;
      }

      // Validate data_type
      if (!column.data_type?.trim()) {
        generalForm.setError(`columns.${index}.data_type`, {
          type: "manual",
          message: dictionary.objectManagement.generalForm.errors.type,
        });
        hasErrors = true;
      }

      //Validate Object name
      if (!objectName.trim()) {
        generalForm.setError("name", {
          type: "manual",
          message:
            dictionary.objectManagement.generalForm.errors.name ||
            "Name is required",
        });
        hasErrors = true;
      } else if (
        !validNameRegex.test(objectName.trim()) ||
        !/^[A-Z]/.test(objectName.trim())
      ) {
        generalForm.setError("name", {
          type: "manual",
          message:
            dictionary.objectManagement.generalForm.errors
              .specialCharactersCapital ||
            "Only letters, numbers, and underscore (_) are allowed",
        });
        hasErrors = true;
      }

      // Validate length/precision if required
      const typeObj = columnDataTypes.find((t) => t.id === column.data_type);
      if (typeObj?.hasLengthOrPrecision) {
        const lengthValue = column.length?.toString().trim();
        if (!lengthValue || lengthValue === "0") {
          generalForm.setError(`columns.${index}.length`, {
            type: "manual",
            message:
              dictionary.objectManagement.generalForm.errors.length ||
              "Length/Precision is required and must be greater than 0",
          });
          hasErrors = true;
        }
      }
    });

    return !hasErrors;
  };

  /**
   * Handle submit general template form
   * @param data - general template form data
   */
  const onSubmitGeneralForm = async (data: GeneralFormDataType) => {
    // Validate all columns before submitting
    if (!validateAllColumns()) {
      return; // Stop submission if there are validation errors
    }

    await handleSubmitGeneralForm(data);
    setSelectedStep(dictionary.objectManagement.steps[1]);
  };

  // Add this function to handle search term changes while preserving focus
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    // Schedule a focus restoration on the next render
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 0);
  };

  return (
    <div className="h-full overflow-auto">
      <Form {...generalForm}>
        <form onSubmit={generalForm.handleSubmit(onSubmitGeneralForm)}>
          <div className="px-4">
            <div className="grid gap-4">
              <FormField
                control={generalForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {dictionary.objectManagement.generalForm.name}
                    </FormLabel>
                    <FormControl>
                      <Input
                        id="name"
                        placeholder={
                          dictionary.objectManagement.generalForm.placeholders
                            .name
                        }
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={generalForm.control}
                name="display_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {dictionary.objectManagement.generalForm.displayName}
                    </FormLabel>
                    <FormControl>
                      <Input
                        id="display_name"
                        placeholder={
                          dictionary.objectManagement.generalForm.placeholders
                            .displayName
                        }
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-between items-center mt-4">
                <h3 className="text-md font-medium">Columns</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addColumn}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Column
                </Button>
              </div>

              {generalForm?.watch("columns")?.map((column, index) => (
                <Collapsible
                  key={index}
                  open={openCollapsibles[index] || false}
                  onOpenChange={() => toggleCollapsible(index)}
                  className="border rounded-md"
                >
                  <div className="flex items-center justify-between p-3 bg-muted/30">
                    <h4 className="text-sm font-medium">
                      {column.name || `Column ${index + 1}`}
                      <span className="ml-2 text-xs text-muted-foreground">
                        {column.data_type}
                      </span>
                    </h4>
                    <div className="flex items-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        type="button"
                        onClick={() => removeColumn(index)}
                        className="h-8 w-8 p-0 mr-1"
                      >
                        <Trash className="h-4 w-4 text-destructive" />
                      </Button>
                      <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                        >
                          <ChevronsUpDown className="h-4 w-4" />
                        </Button>
                      </CollapsibleTrigger>
                    </div>
                  </div>

                  <CollapsibleContent className="p-3 space-y-3 bg-background">
                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        control={generalForm.control}
                        name={`columns.${index}.name`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="column_name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={generalForm.control}
                        name={`columns.${index}.display_name`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Display Name</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="display_name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        control={generalForm.control}
                        name={`columns.${index}.data_type`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Type</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Select a type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {/* Search input at the top of dropdown */}
                                <div className="p-2 border-b">
                                  <Input
                                    ref={searchInputRef}
                                    placeholder="Search types..."
                                    className="h-8"
                                    onChange={handleSearchChange}
                                    value={searchTerm}
                                  />
                                </div>

                                {/* Filter items based on search */}
                                {columnDataTypes
                                  .filter((type) =>
                                    type.label
                                      .toLowerCase()
                                      .includes(searchTerm.toLowerCase()),
                                  )
                                  .map((type) => (
                                    <SelectItem key={type.id} value={type.id}>
                                      {type.label}
                                    </SelectItem>
                                  ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Show length/precision field if the type supports it */}
                      {columnDataTypes.find(
                        (t) =>
                          t.id ===
                          generalForm.watch(`columns.${index}.data_type`),
                      )?.hasLengthOrPrecision && (
                        <FormField
                          control={generalForm.control}
                          name={`columns.${index}.length`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Length/Precision *</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="number"
                                  placeholder="255"
                                  min={1}
                                  value={
                                    typeof field.value === "boolean"
                                      ? field.value
                                        ? 1
                                        : 0
                                      : (field.value as
                                          | string
                                          | number
                                          | undefined)
                                  }
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                    </div>
                    <div className="flex">
                      <div className="grid grid-cols-2 gap-3">
                        <FormField
                          control={generalForm.control}
                          name={`columns.${index}.is_primary_key`}
                          render={({ field }) => (
                            <FormItem className="flex items-center space-x-2 space-y-0">
                              <FormControl>
                                <Switch
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                              </FormControl>
                              <FormLabel>Primary Key</FormLabel>
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormField
                          control={generalForm.control}
                          name={`columns.${index}.hide_column`}
                          render={({ field }) => (
                            <FormItem className="flex items-center space-x-2 space-y-0">
                              <FormControl>
                                <Switch checked={field.value} />
                              </FormControl>
                              <FormLabel>Ocultar</FormLabel>
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </div>
          <SheetFooter className="mt-10">
            <Button
              type="submit"
              className="w-fit ml-auto"
              disabled={!(generalForm.watch("columns")?.length > 0)}
            >
              {dictionary.objectManagement.continue}
            </Button>
          </SheetFooter>
        </form>
      </Form>
    </div>
  );
};

export default GeneralForm;
