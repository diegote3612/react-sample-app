import { useState } from "react";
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
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

import {
  GeneralInfoFormDataType,
  Step,
  RolesFormDataType,
} from "../../interfaces/tenants";
import { Language } from "../../utils/dictionary/language_en";
import { mockRoles } from "../../utils/constants";
import { TenantType } from "@/services/interfaces/tenants";
import { Loader2 } from "lucide-react";

interface Props {
  tenant?: TenantType;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  rolesForm: UseFormReturn<RolesFormDataType>;
  dictionary: Language;
  loadingSubmit?: boolean;
  setSelectedStep: (step: Step) => void;
  handleSubmitRolesForm: (
    generalInfoForm: GeneralInfoFormDataType,
    rolesForm: RolesFormDataType,
    tenant?: TenantType,
  ) => void;
}

const RolesForm = ({
  tenant,
  generalInfoForm,
  rolesForm,
  dictionary,
  loadingSubmit,
  setSelectedStep,
  handleSubmitRolesForm,
}: Props) => {
  const [searchQuery, setSearchQuery] = useState("");

  /**
   * Handle submit general info tenant form
   * @param data - general info tenant form data
   */
  const onSubmitUsersGroup = async (data: RolesFormDataType) => {
    const generalInfoData = generalInfoForm.getValues();
    await handleSubmitRolesForm(generalInfoData, data, tenant);
    if (!loadingSubmit) {
      rolesForm.reset();
      generalInfoForm.reset();
      setSelectedStep(dictionary.tenantsManagement.form.steps[0]);
    }
  };

  // Filter roles based on search query
  const filteredRoles = mockRoles.filter((role) =>
    role.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
    <div className="grid gap-4 px-4">
      <Input
        id="search-users-groups"
        placeholder={dictionary.tenantsManagement.form.searchRoles}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {/* <div className="grid gap-2">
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
      </div> */}
      <Form {...rolesForm}>
        <form
          onSubmit={rolesForm.handleSubmit(onSubmitUsersGroup)}
          className="space-y-8"
        >
          <Card className="gap-3 px-2 py-4">
            <CardContent className="px-0">
              <FormField
                control={rolesForm.control}
                name="roles"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">
                        {dictionary.tenantsManagement.form.selectRoles}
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
                        {dictionary.tenantsManagement.form.selectAll}
                      </label>
                    </div>
                    <div className="grid gap-2 ml-4">
                      {filteredRoles.length > 0 ? (
                        filteredRoles.map((group) => (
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
                                      type="button"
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
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          {dictionary.tenantsManagement.form.noRolesFound}
                        </p>
                      )}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          <div className="flex justify-end w-full">
            <Button
              id="submit-tenant-action"
              disabled={loadingSubmit}
              type="submit"
            >
              {loadingSubmit && <Loader2 className="animate-spin" />}
              {dictionary.tenantsManagement.save}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default RolesForm;
