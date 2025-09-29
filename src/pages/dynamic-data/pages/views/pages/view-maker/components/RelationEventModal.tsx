import { EventsResponseType, EventType } from "@/services/interfaces/events.ts";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { useState, useMemo } from "react";

interface RelationEventModalProps {
  onClose: () => void;
  eventList: EventsResponseType | undefined;
  selectedEvent: EventType | null;
  setSelectedEvent: React.Dispatch<React.SetStateAction<EventType | null>>;
}

const RelationEventModal = ({
  onClose,
  eventList,
  setSelectedEvent,
  selectedEvent,
}: RelationEventModalProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [tempSelectedEvent, setTempSelectedEvent] = useState<EventType | null>(
    selectedEvent,
  );

  // Función para manejar el cambio en el input de búsqueda
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Función para manejar la selección de un evento
  /*const handleEventSelection = (event: EventType | null) => {
        setSelectedEvent(event);
    };*/

  // Filtrar eventos basado en el término de búsqueda
  const filteredEvents = useMemo(() => {
    if (!eventList?.data) return [];

    if (!searchTerm.trim()) {
      return eventList.data;
    }

    return eventList.data.filter((event) =>
      event.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [eventList?.data, searchTerm]);

  return (
    <div
      id="crypto-modal"
      aria-hidden="false"
      className="fixed inset-0 z-50 flex justify-center items-center w-full h-full bg-black/70 bg-opacity-10"
      onClick={onClose}
    >
      <div
        className="relative p-4 w-full max-w-md max-h-full"
        onClick={(e) => e.stopPropagation()} // Prevenir que se cierre al hacer click en el contenido
      >
        <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-900">
          <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Relacionar evento
            </h3>
            <button
              type="button"
              className="text-red-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm h-8 w-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
              onClick={onClose}
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>
          <div className="p-4 md:p-5">
            <div className="flex gap-2 justify-center">
              <Input
                className="mb-5"
                placeholder="Buscar evento..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <Button
                variant="ghost"
                onClick={() => setTempSelectedEvent(null)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-brush-cleaning-icon lucide-brush-cleaning"
                  color="blue"
                >
                  <path d="m16 22-1-4" />
                  <path d="M19 13.99a1 1 0 0 0 1-1V12a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v.99a1 1 0 0 0 1 1" />
                  <path d="M5 14h14l1.973 6.767A1 1 0 0 1 20 22H4a1 1 0 0 1-.973-1.233z" />
                  <path d="m8 22 1-4" />
                </svg>
              </Button>
            </div>
            <p className="text-sm font-normal text-gray-500 dark:text-gray-400">
              Seleccione el evento que quiere relacionar a este botón
            </p>
            <ul className="my-4 space-y-3 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
              {filteredEvents.length > 0 ? (
                filteredEvents.map((event, index) => (
                  <li key={event._id || index}>
                    <label className="flex items-center p-3 text-base font-bold text-gray-900 rounded-lg bg-gray-50 hover:bg-gray-100 group hover:shadow dark:bg-gray-800 dark:hover:bg-gray-500 dark:text-white cursor-pointer">
                      <input
                        type="radio"
                        name="selectedEvent"
                        value={event._id || index.toString()}
                        checked={tempSelectedEvent?._id === event._id}
                        onChange={() => setTempSelectedEvent(event)}
                        className="mr-3"
                      />
                      <span className="flex-1 whitespace-nowrap">
                        {event.name}
                      </span>
                    </label>
                  </li>
                ))
              ) : (
                <li className="text-center text-gray-500 dark:text-gray-400 py-4">
                  No se encontraron eventos que coincidan con "{searchTerm}"
                </li>
              )}
            </ul>
            <div className="flex gap-2 justify-between items-center">
              <a className="inline-flex items-center text-xs font-normal text-blue-500 dark:text-blue-400">
                {tempSelectedEvent?.name}
              </a>
              <Button
                onClick={() => {
                  setSelectedEvent(tempSelectedEvent);
                  onClose();
                }}
              >
                Aplicar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelationEventModal;
