import { UseFormReturn } from "react-hook-form";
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
import { Textarea } from "@/components/ui/textarea";

import { Language } from "../../utils/dictionary/language_en";

import { GeneralInfoFormDataType } from "../../interfaces/event-flows";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { EventTypeFormDataType } from "@/pages/system/pages/event-types/interfaces/event-types.ts";

interface Props {
  generalInfoForm: UseFormReturn<EventTypeFormDataType>;
  dictionary: Language;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
}

const GeneralInfoForm = ({
  generalInfoForm,
  dictionary,
  handleSubmitGeneralInfoForm,
}: Props) => {
  /**
   * Handle submit general info event flow form
   */
  const onSubmitGeneralInfo = async (data: GeneralInfoFormDataType) => {
    handleSubmitGeneralInfoForm(data);
  };

  return (
    <Form {...generalInfoForm}>
      <form onSubmit={generalInfoForm.handleSubmit(onSubmitGeneralInfo)}>
        <div className="px-4">
          <div className="grid gap-4">
            <FormField
              control={generalInfoForm.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{dictionary.eventsManagement.form.name}</FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      placeholder={
                        dictionary.eventsManagement.form.placeholders.name
                      }
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={generalInfoForm.control}
              name="icon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{dictionary.eventsManagement.form.icon}</FormLabel>
                  <FormControl>
                    <Input
                      id="icon"
                      placeholder={
                        dictionary.eventsManagement.form.placeholders.icon
                      }
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={generalInfoForm.control}
              name="hook_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {dictionary.eventsManagement.form.hook_type}
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            dictionary.eventsManagement.form.placeholders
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
              control={generalInfoForm.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {dictionary.eventsManagement.form.description}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      id="description"
                      className="h-35"
                      placeholder={
                        dictionary.eventsManagement.form.placeholders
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
          <Button type="submit" className="ml-auto w-fit">
            {dictionary.eventsManagement.save}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
};

export default GeneralInfoForm;
