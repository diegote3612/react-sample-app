import { useUiStore } from "@/store/uiStore";
import { UseFormReturn } from "react-hook-form";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import EventsForm from "./EventsForm";
import GeneralForm from "./GeneralForm";
import Steps from "./Steps";

import { GeneralFormDataType, Node } from "../../interfaces/objectModeler";
import { getDictionary } from "../../utils/functions";
import { STEPS_IDS } from "../../utils/constants";
import { EventsResponseType, EventType } from "@/services/interfaces/events";
import { ObjectDataResponseType } from "@/services/interfaces/object-data";

interface Props {
  nodes: Node[];
  objectDataModel?: ObjectDataResponseType;
  showCreateObject: boolean;
  selectedNode: Node | null;
  generalForm: UseFormReturn<GeneralFormDataType>;
  loadingEventFlows: boolean;
  eventFlowsData?: EventsResponseType;
  steps: {
    id: string;
    title: string;
  }[];
  selectedStep: {
    id: string;
    title: string;
  };
  setSelectedStep: (step: { id: string; title: string }) => void;
  setNodes: (nodes: Node[]) => void;
  setShowCreateObject: (show: boolean) => void;
  handleSubmitGeneralForm: (data: GeneralFormDataType) => void;
  handleSaveObjectData: (
    selectedNodes: EventType[],
    selectedNode: Node | null,
  ) => void;
}

const ObjectManagement = ({
  nodes,
  objectDataModel,
  showCreateObject,
  selectedNode,
  generalForm,
  loadingEventFlows,
  eventFlowsData,
  selectedStep,
  steps,
  setSelectedStep,
  setNodes,
  setShowCreateObject,
  handleSubmitGeneralForm,
  handleSaveObjectData,
}: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const isNewNode = selectedNode?.id?.includes("new-node");

  /**
   *  Handles the change of the open state of the sheet
   * @param isOpen
   */
  const handleOpenChange = (isOpen: boolean) => {
    setShowCreateObject(isOpen);

    if (!isOpen) {
      generalForm.reset();
      setSelectedStep(steps[0]);
    }
  };

  return (
    <Sheet open={showCreateObject} onOpenChange={handleOpenChange}>
      <SheetContent>
        <SheetHeader className="pb-0">
          <SheetTitle>
            {isNewNode ? dictionary.createObject : dictionary.updateObject}
          </SheetTitle>
          <SheetDescription />
        </SheetHeader>
        <Steps
          steps={steps}
          selectedStep={selectedStep}
          generalForm={generalForm}
          setSelectedStep={setSelectedStep}
        />
        {selectedStep.id === STEPS_IDS.GENERAL && (
          <GeneralForm
            generalForm={generalForm}
            handleSubmitGeneralForm={handleSubmitGeneralForm}
            setSelectedStep={setSelectedStep}
          />
        )}
        {selectedStep.id === STEPS_IDS.EVENTS && (
          <EventsForm
            nodes={nodes}
            objectDataModel={objectDataModel}
            loadingEventFlows={loadingEventFlows}
            eventFlowsData={eventFlowsData}
            selectedNode={selectedNode}
            setNodes={setNodes}
            handleSaveObjectData={handleSaveObjectData}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};

export default ObjectManagement;
