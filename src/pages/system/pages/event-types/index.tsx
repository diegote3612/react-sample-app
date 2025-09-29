import EventTypesTable from "./components/event-types-table/EventTypesTable";
import Title from "./components/Title";

import useEventTypes from "./hooks/useEventTypes";
import { getDictionary, getEventTypesTableColumns } from "./utils/functions";
import { useUiStore } from "@/store/uiStore";

const EventTypesPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    loadingEventTypes,
    eventTypesData,
    eventTypeForm,
    handleSubmitEventTypeForm,
    handleDeleteEventType,
    setSelectedEventType,
    loadingSubmit,
    setOpenEventTypeManagement,
    openEventTypeManagment,
  } = useEventTypes();

  return (
    <div>
      <Title />
      <EventTypesTable
        loadingEventTypes={loadingEventTypes}
        columns={getEventTypesTableColumns(
          dictionary,
          eventTypeForm,
          handleSubmitEventTypeForm,
          handleDeleteEventType,
          setSelectedEventType,
          openEventTypeManagment,
          setOpenEventTypeManagement,
          loadingSubmit,
        )}
        loadingSubmit={loadingSubmit}
        setOpenEventTypeManagment={setOpenEventTypeManagement}
        setSelectedEventType={setSelectedEventType}
        data={eventTypesData?.data || []}
        eventTypeForm={eventTypeForm}
        openEventTypeManagment={openEventTypeManagment}
        handleSubmitEventTypeForm={handleSubmitEventTypeForm}
      />
    </div>
  );
};

export default EventTypesPage;
