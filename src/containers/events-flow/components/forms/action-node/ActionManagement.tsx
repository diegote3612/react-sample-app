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
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { GeneralInfoForm } from "@/containers/events-flow/interfaces/event-flow";
import { UseFormReturn } from "react-hook-form";
import { useUiStore } from "@/store/uiStore.ts";
import { getDictionary } from "@/containers/events-flow/utils/functions.ts";
import { useState } from "react";
import { Save } from "lucide-react";

interface Props {
  open: boolean;
  generalInfoActionForm: UseFormReturn<GeneralInfoForm>;
  setOpen: (open: boolean) => void;
  handleSubmitActionGeneralInfo: (
    generalInfoActionForm: GeneralInfoForm,
  ) => void;
}

const ActionManagement = ({
  open,
  generalInfoActionForm,
  setOpen,
  handleSubmitActionGeneralInfo,
}: Props) => {
  /**
   *  Handles the change of the open state of the sheet
   * @param isOpen
   */
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
  };
  const [openDropdown, setOpenDropDown] = useState(false);
  const handleChangeOpenDropdown = () => {
    setOpenDropDown(!openDropdown);
  };

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);
  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader className="pb-0">
          <SheetTitle>{dictionary.actionNode.editActionNode}</SheetTitle>
        </SheetHeader>
        <Form {...generalInfoActionForm}>
          <form
            onSubmit={generalInfoActionForm.handleSubmit(
              handleSubmitActionGeneralInfo,
            )}
          >
            <div className="px-4">
              <div className="grid gap-4">
                <FormField
                  control={generalInfoActionForm.control}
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
                <div className="flex gap-4 items-end">
                  <div className="w-28">
                    <button
                      onClick={handleChangeOpenDropdown}
                      className="w-full text-white bg-blue-700 hover:bg-blue-800
                   focus:ring-4 focus:outline-none focus:ring-blue-300
                   font-medium rounded-lg text-sm px-3 py-2.5
                   text-center inline-flex items-center"
                      type="button"
                    >
                      Method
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

                  {/* Input grande */}
                  <div className="flex-1">
                    <FormLabel>URL Endpoint</FormLabel>
                    <Input id="label" placeholder="https://..." />
                  </div>
                </div>

                <div className="flex border-b border-gray-700 mb-4">
                  <button className="px-4 py-2 text-sm text-blue-600 border-b-2 border-blue-600">
                    Headers
                  </button>
                  <button className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200">
                    Body
                  </button>
                  <button className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200">
                    Params
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex gap-2 items-center">
                    <Input
                      type="text"
                      value="Content-Type"
                      className="flex-1 bg-transparent border border-gray-700 rounded px-2 py-1 text-sm"
                    />
                    <Input
                      type="text"
                      value="application/json"
                      className="flex-1 bg-transparent border border-gray-700 rounded px-2 py-1 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="text"
                      value="x-api-key"
                      className="flex-1 bg-transparent border border-gray-700 rounded px-2 py-1 text-sm"
                    />
                    <Input
                      type="text"
                      value="kZUL57xitJ7wYXroppJYcaWC"
                      className="flex-1 bg-transparent border border-gray-700 rounded px-2 py-1 text-sm"
                    />
                  </div>
                  <Button
                    className="text-blue-600 text-sm hover:underline"
                    variant="ghost"
                  >
                    + Add Header
                  </Button>
                </div>

                <div className="mt-4">
                  <button className="w-full bg-gray-100 hover:bg-blue-500 hover:text-white py-2 rounded-md text-sm">
                    Test Endpoint
                  </button>
                </div>

                <div className="mt-4 bg-black rounded-md p-3 text-sm text-gray-300 font-mono">
                  {"{}"} <span className="italic text-gray-500">0 items</span>
                </div>

                <FormField
                  control={generalInfoActionForm.control}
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
            <SheetFooter className="mt-2">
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

export default ActionManagement;
