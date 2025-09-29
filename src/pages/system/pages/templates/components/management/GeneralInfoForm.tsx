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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { Language } from "../../utils/dictionary/language_en";

import { GeneralInfoFormDataType, Step } from "../../interfaces/templates";

interface Props {
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  dictionary: Language;
  setSelectedStep: (step: Step) => void;
  handleSubmitGeneralInfoForm: (data: GeneralInfoFormDataType) => void;
}

const GeneralInfoForm = ({
  generalInfoForm,
  dictionary,
  setSelectedStep,
  handleSubmitGeneralInfoForm,
}: Props) => {
  /**
   * Handle submit general info template form
   * @param data - general info template form data
   */
  const onSubmitGeneralInfo = async (data: GeneralInfoFormDataType) => {
    await handleSubmitGeneralInfoForm(data);
    setSelectedStep(dictionary.templateManagement.form.steps[1]);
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
                  <FormLabel>
                    {dictionary.templateManagement.form.name}
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      placeholder={
                        dictionary.templateManagement.form.placeholders.name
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
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {dictionary.templateManagement.form.description}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      id="description"
                      className="h-35"
                      placeholder={
                        dictionary.templateManagement.form.placeholders
                          .description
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
              name="private"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>
                      {dictionary.templateManagement.form.private}
                    </FormLabel>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>
        <SheetFooter className="mt-10">
          <Button type="submit" className="w-fit ml-auto">
            {dictionary.templateManagement.continue}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
};

export default GeneralInfoForm;
