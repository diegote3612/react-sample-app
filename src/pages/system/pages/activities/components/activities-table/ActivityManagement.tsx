import { UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "@/components/ui/select";

import { Language } from "../../utils/dictionary/language_en";

import { ActivityType } from "@/services/interfaces/activities";
import { ActivitiesFormDataType } from "../../interfaces/activities";

interface Props {
  open: boolean;
  type: "update" | "create";
  activity?: ActivityType;
  dictionary: Language;
  activityForm: UseFormReturn<ActivitiesFormDataType>;
  loadingSubmit?: boolean;
  handleSubmitActivity: (data: ActivitiesFormDataType) => void;
  onOpenChange: (open: boolean) => void;
}

const ActivityManagement = ({
  open,
  type,
  activity,
  dictionary,
  loadingSubmit,
  activityForm,
  handleSubmitActivity,
  onOpenChange,
}: Props) => {
  const title =
    type === "update"
      ? dictionary.activityManagement.titleUpdate
      : dictionary.activityManagement.titleCreate;

  /**
   * Handle submit activity form
   * @param data - Activity form data
   */
  const onSubmit = async (data: ActivitiesFormDataType) => {
    handleSubmitActivity(data);
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(open) => {
        // Prevent closing when loading
        if (!open && loadingSubmit) {
          return;
        }
        onOpenChange(open);
      }}
    >
      <SheetContent
        onPointerDownOutside={(e) => {
          // Prevent closing when clicking outside during loading
          if (loadingSubmit) {
            e.preventDefault();
          }
        }}
        onEscapeKeyDown={(e) => {
          // Prevent closing with Escape key during loading
          if (loadingSubmit) {
            e.preventDefault();
          }
        }}
      >
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
            {dictionary.activityManagement.description}
          </SheetDescription>
        </SheetHeader>
        <Form {...activityForm}>
          <form onSubmit={activityForm.handleSubmit(onSubmit)}>
            <div className="px-4">
              <div className="grid gap-4">
                <FormField
                  control={activityForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {dictionary.activityManagement.form.name}
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="name"
                          placeholder={
                            dictionary.activityManagement.form.placeholders.name
                          }
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={activityForm.control}
                  name="activity_type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {dictionary.activityManagement.form.activity_type}
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl className="w-full">
                          <SelectTrigger>
                            <SelectValue
                              placeholder={
                                dictionary.activityManagement.form.placeholders
                                  .activityType
                              }
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="rule">Regla</SelectItem>
                          <SelectItem value="action">Accion</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={activityForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {dictionary.activityManagement.form.description}
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          id="description"
                          className="h-35"
                          placeholder={
                            dictionary.activityManagement.form.placeholders
                              .description
                          }
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <SheetFooter className="mt-10">
              <Button
                id={`${type}-${activity?._id}-submit`}
                type="submit"
                className="w-fit ml-auto"
              >
                {dictionary.activityManagement.save}
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};

export default ActivityManagement;
