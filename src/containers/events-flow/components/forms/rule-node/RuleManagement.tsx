import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { UseFormReturn } from "react-hook-form";
import { GeneralInfoForm } from "@/containers/events-flow/interfaces/event-flow.ts";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Button } from "@/components/ui/button.tsx";
import { getDictionary } from "@/containers/events-flow/utils/functions.ts";
import { useUiStore } from "@/store/uiStore.ts";
import { useState } from "react";
import { Save } from "lucide-react";

interface Props {
  open: boolean;
  generalInfoRuleForm: UseFormReturn<GeneralInfoForm>;
  setOpen: (open: boolean) => void;
  handleSubmitRuleGeneralInfo: (generalInfoRuleForm: GeneralInfoForm) => void;
}

const RuleManagement = ({
  open,
  generalInfoRuleForm,
  setOpen,
  handleSubmitRuleGeneralInfo,
}: Props) => {
  /**
   *  Handles the change of the open state of the sheet
   * @param isOpen
   */
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
  };
  const [openDropdown, setOpenDropDown] = useState(false);
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);
  const handleChangeOpenDropdown = () => {
    setOpenDropDown(!openDropdown);
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader className="pb-0">
          <SheetTitle>{dictionary.ruleNode.editRuleNode}</SheetTitle>
        </SheetHeader>
        <Form {...generalInfoRuleForm}>
          <form
            onSubmit={generalInfoRuleForm.handleSubmit(
              handleSubmitRuleGeneralInfo,
            )}
          >
            <div className="px-4">
              <div className="grid gap-4">
                <FormField
                  control={generalInfoRuleForm.control}
                  name="label"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Label</FormLabel>
                      <FormControl>
                        <Input
                          id="label"
                          placeholder="Enter label"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormLabel>If</FormLabel>
                <div className="flex gap-3">
                  <div className="w-28">
                    <button
                      onClick={handleChangeOpenDropdown}
                      className="w-full text-white bg-blue-700 hover:bg-blue-800
                               focus:ring-4 focus:outline-none focus:ring-blue-300
                               font-medium rounded-lg text-sm px-3 py-2.5
                               text-center inline-flex items-center"
                      type="button"
                    >
                      Value
                      <svg
                        className="w-2.5 h-2.5 ms-2"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 10 6"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m1 1 4 4 4-4"
                        />
                      </svg>
                    </button>

                    {openDropdown && (
                      <div className="absolute mt-2 w-28 bg-white rounded-lg shadow-md z-10">
                        <ul className="py-2 text-sm text-gray-700">
                          {["POST", "GET", "PUT", "DELETE"].map((method) => (
                            <li key={method}>
                              <button
                                onClick={() => {
                                  console.log("Seleccionaste", method);
                                }}
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                type="button"
                              >
                                {method}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  <Input placeholder="Type value" />
                </div>
                <div className="border rounded-sm w-[30px] h-[30px] shadow-xs text-center">
                  =
                </div>
                <div className="flex gap-3">
                  <div className="w-28">
                    <button
                      onClick={handleChangeOpenDropdown}
                      className="w-full text-white bg-blue-700 hover:bg-blue-800
                               focus:ring-4 focus:outline-none focus:ring-blue-300
                               font-medium rounded-lg text-sm px-3 py-2.5
                               text-center inline-flex items-center"
                      type="button"
                    >
                      Value
                      <svg
                        className="w-2.5 h-2.5 ms-2"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 10 6"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m1 1 4 4 4-4"
                        />
                      </svg>
                    </button>

                    {openDropdown && (
                      <div className="absolute mt-2 w-28 bg-white rounded-lg shadow-md z-10">
                        <ul className="py-2 text-sm text-gray-700">
                          {["POST", "GET", "PUT", "DELETE"].map((method) => (
                            <li key={method}>
                              <button
                                onClick={() => {
                                  console.log("Seleccionaste", method);
                                }}
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                type="button"
                              >
                                {method}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  <Input placeholder="Type value" />
                </div>
                <div>
                  <Button
                    className="text-blue-600 text-sm hover:underline"
                    variant="ghost"
                  >
                    + Add another condition
                  </Button>
                </div>

                <FormField
                  control={generalInfoRuleForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          id="description"
                          className="h-35"
                          placeholder="Enter description"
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
                {dictionary.saveChanges}
                <Save></Save>
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};

export default RuleManagement;
