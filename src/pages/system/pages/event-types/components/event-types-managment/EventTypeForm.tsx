import { UseFormReturn } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form.tsx";
import { Input } from "@/components/ui/input.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { SheetFooter } from "@/components/ui/sheet.tsx";
import { Button } from "@/components/ui/button.tsx";
import { EventTypeFormDataType } from "@/pages/system/pages/event-types/interfaces/event-types.ts";
import { Language } from "@/pages/system/pages/event-types/utils/dictionary/language_en.ts";

interface Props {
  eventTypeForm: UseFormReturn<EventTypeFormDataType>;
  dictionary: Language;
  setOpen: (open: boolean) => void;
  handleSubmitGeneralInfoForm: (data: EventTypeFormDataType) => void;
}

const EventTypeForm = ({
  eventTypeForm,
  dictionary,
  setOpen,
  handleSubmitGeneralInfoForm,
}: Props) => {
  /**
   * Handle submit general info view form
   */
  const onSubmit = async (data: EventTypeFormDataType) => {
    handleSubmitGeneralInfoForm(data);
    setOpen(false);
  };

  return (
    <Form {...eventTypeForm}>
      <form onSubmit={eventTypeForm.handleSubmit(onSubmit)}>
        <div className="px-4">
          <div className="grid gap-4">
            <FormField
              control={eventTypeForm.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{dictionary.eventManagement.form.name}</FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      placeholder={
                        dictionary.eventManagement.form.placeholders.name
                      }
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={eventTypeForm.control}
              name="icon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{dictionary.eventManagement.form.icon}</FormLabel>
                  <FormControl>
                    <Input
                      id="icon"
                      placeholder={
                        dictionary.eventManagement.form.placeholders.icon
                      }
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={eventTypeForm.control}
              name="hook_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {dictionary.eventManagement.form.hook_type}
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            dictionary.eventManagement.form.placeholders
                              .hookType
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="system">System</SelectItem>
                      <SelectItem value="user-task">User-task</SelectItem>
                      <SelectItem value="timer">Timer</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={eventTypeForm.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {dictionary.eventManagement.form.description}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      id="description"
                      className="h-35"
                      placeholder={
                        dictionary.eventManagement.form.placeholders.description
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
          <Button type="submit" className="w-fit ml-auto">
            {dictionary.eventManagement.save}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
};

export default EventTypeForm;
