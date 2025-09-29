import { UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  GeneralInfoFormDataType,
  Step,
  RolesFormDataType,
} from "../../interfaces/templates";
import { Language } from "../../utils/dictionary/language_en";

interface Props {
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  rolesForm: UseFormReturn<RolesFormDataType>;
  dictionary: Language;
  setOpen: (open: boolean) => void;
  setSelectedStep: (step: Step) => void;
  handleSubmitRolesForm: (data: RolesFormDataType) => void;
}

const RolesForm = ({
  generalInfoForm,
  rolesForm,
  dictionary,
  setOpen,
  setSelectedStep,
  handleSubmitRolesForm,
}: Props) => {
  /**
   * Handle submit general info template form
   * @param data - general info template form data
   */
  const onSubmitUsersGroup = async (data: RolesFormDataType) => {
    await handleSubmitRolesForm(data);
    rolesForm.reset();
    generalInfoForm.reset();
    setSelectedStep(dictionary.templateManagement.form.steps[0]);
    setOpen(false);
  };

  const mockRoles = [
    {
      id: "role-1",
      label: "Role 1",
    },
    {
      id: "role-2",
      label: "Role 2",
    },
    {
      id: "role-3",
      label: "Role 3",
    },
    {
      id: "role-4",
      label: "Role 4",
    },
  ];

  // Function to handle the "Select All" checkbox
  const handleSelectAll = (checked: boolean) => {
    const allGroupIds = mockRoles.map((group) => group.id);
    if (checked) {
      rolesForm.setValue("roles", allGroupIds);
    } else {
      rolesForm.setValue("roles", []);
    }
  };

  // Determine if all checkboxes are checked
  const isAllSelected = () => {
    const selectedGroups = rolesForm.watch("roles") || [];
    return mockRoles.length > 0 && selectedGroups.length === mockRoles.length;
  };

  return (
    <div className="px-4 grid gap-4">
      <Input
        id="search-users-groups"
        placeholder={dictionary.templateManagement.form.searchRoles}
      />
      <div className="grid gap-2">
        <Select>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Selecciona un proyecto" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">Apple</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Todos los visibles" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">Apple</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Orden A-Z" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">Apple</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <Form {...rolesForm}>
        <form
          onSubmit={rolesForm.handleSubmit(onSubmitUsersGroup)}
          className="space-y-8"
        >
          <Card className="px-2 py-4 gap-3">
            <CardContent className="px-0">
              <FormField
                control={rolesForm.control}
                name="roles"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">
                        {dictionary.templateManagement.form.selectRoles}
                      </FormLabel>
                    </div>
                    {/* Select All Checkbox */}
                    <div className="flex flex-row items-start mb-1">
                      <Checkbox
                        id="select-all-groups"
                        checked={isAllSelected()}
                        onCheckedChange={handleSelectAll}
                      />
                      <label
                        htmlFor="select-all-groups"
                        className="ml-2 text-sm font-medium cursor-pointer"
                      >
                        {dictionary.templateManagement.form.selectAll}
                      </label>
                    </div>
                    <div className="grid ml-4 gap-2">
                      {mockRoles.map((group) => (
                        <FormField
                          key={group.id}
                          control={rolesForm.control}
                          name="roles"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={group.id}
                                className="flex flex-row items-start"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(group.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([
                                            ...(field.value || []),
                                            group.id,
                                          ])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== group.id,
                                            ),
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="text-sm font-normal cursor-pointer">
                                  {group.label}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          <div className="w-full flex justify-end">
            <Button id="submit-template-action" type="submit">
              {dictionary.templateManagement.save}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default RolesForm;
