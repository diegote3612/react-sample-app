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

import { GeneralInfoFormDataType } from "../../interfaces/group-views";

interface Props {
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  dictionary: Language;
  setOpen: (open: boolean) => void;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
}

const GeneralInfoForm = ({
  generalInfoForm,
  dictionary,
  setOpen,
  handleSubmitGeneralInfoForm,
}: Props) => {
  /**
   * Handle submit general info group view form
   */
  const onSubmitGeneralInfo = async (data: GeneralInfoFormDataType) => {
    handleSubmitGeneralInfoForm(data);
    setOpen(false);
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
                    {dictionary.groupViewsManagement.form.name}
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      placeholder={
                        dictionary.groupViewsManagement.form.placeholders.name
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
                    {dictionary.groupViewsManagement.form.description}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      id="description"
                      className="h-35"
                      placeholder={
                        dictionary.groupViewsManagement.form.placeholders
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
            {dictionary.groupViewsManagement.save}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
};

export default GeneralInfoForm;
