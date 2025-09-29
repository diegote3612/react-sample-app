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

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

import { GeneralInfoFormDataType } from "../../interfaces/projects";

interface Props {
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  setOpen: (open: boolean) => void;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
}

const GeneralInfoForm = ({
  generalInfoForm,
  setOpen,
  handleSubmitGeneralInfoForm,
}: Props) => {
  const lang = useUiStore((state) => state.language);
  const dictionary = getDictionary(lang);

  /**
   * Handle submit general info project form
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
                    {dictionary.projectsManagement.form.name}
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      placeholder={
                        dictionary.projectsManagement.form.placeholders.name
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
                    {dictionary.projectsManagement.form.description}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      id="description"
                      className="h-35"
                      placeholder={
                        dictionary.projectsManagement.form.placeholders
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
            {dictionary.projectsManagement.update}
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
};

export default GeneralInfoForm;
