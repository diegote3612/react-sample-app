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

import { GeneralInfoFormDataType, Step } from "../../interfaces/tenants";

interface Props {
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  dictionary: Language;
  setSelectedStep: (step: Step) => void;
}

const GeneralInfoForm = ({
  generalInfoForm,
  dictionary,
  setSelectedStep,
}: Props) => {
  /**
   * Handle submit general info tenant form
   */
  const onSubmitGeneralInfo = async () => {
    setSelectedStep(dictionary.tenantsManagement.form.steps[1]);
  };

  return (
    <Form {...generalInfoForm}>
      <form onSubmit={generalInfoForm.handleSubmit(onSubmitGeneralInfo)}>
        <div className="px-4">
          <div className="grid gap-4">
            <FormField
              control={generalInfoForm.control}
              name="display_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {dictionary.tenantsManagement.form.displayName}
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      placeholder={
                        dictionary.tenantsManagement.form.placeholders
                          .displayName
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
                    {dictionary.tenantsManagement.form.description}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      id="description"
                      className="h-35"
                      placeholder={
                        dictionary.tenantsManagement.form.placeholders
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
            {dictionary.tenantsManagement.continue}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
};

export default GeneralInfoForm;
