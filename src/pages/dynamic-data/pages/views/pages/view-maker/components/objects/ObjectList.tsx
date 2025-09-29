import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import ObjectCard from "./ObjectCard";

import { getDictionary } from "../../utils/functions";
import { useUiStore } from "@/store/uiStore";

import { ObjectDataTableType } from "@/services/interfaces/object-data";
import {
  Search,
  Type,
  FileText,
  Send,
  Database,
  Blocks,
  ChartBarStackedIcon,
} from "lucide-react";
import { DroppedItem } from "../../interfaces/maker";
import ComponentCard from "../ComponentCard";

interface ObjectsListProps {
  objects: ObjectDataTableType[];
  droppedItems: DroppedItem[];
  searchTerm: string;
  onSearch: (term: string) => void;
  hideCards: boolean;
  setHideCards: React.Dispatch<React.SetStateAction<boolean>>;
}

const ObjectsList = ({
  objects,
  droppedItems,
  searchTerm,
  onSearch,
  hideCards,
  setHideCards,
}: ObjectsListProps) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).objectsList;
  const droppedObjectIds = droppedItems
    .filter((item) => item.type === "object")
    .map((item) => item.originalObject.id);

  const availableObjects = objects.filter(
    (obj) => !droppedObjectIds.includes(obj.id),
  );

  const handleToggleChange = (checked: boolean) => {
    setHideCards(checked);
  };

  const hasSubmitButton = droppedItems.some((item) => item.type === "submit");

  return (
    <div className="w-80 p-6 bg-muted/30 overflow-y-auto">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <ChartBarStackedIcon className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold">Opciones</h2>
        </div>
        <div className="border p-3 pr-3 rounded-lg shadow-sm pl-[-5]">
          <label className="inline-flex items-center cursor-pointer ">
            <span className="pr-2 ml-10 text-[13px]">
              Esconder/Mostrar tarjetas
            </span>
            <input
              type="checkbox"
              className="sr-only peer"
              checked={hideCards}
              onChange={(e) => handleToggleChange(e.target.checked)}
            />
            <div
              className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4
                      peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full
                      peer dark:bg-gray-700 peer-checked:after:translate-x-full
                      rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white
                      after:content-[''] after:absolute after:top-[2px] after:start-[2px]
                      after:bg-white after:border-gray-300 after:border after:rounded-full
                      after:h-5 after:w-5 after:transition-all dark:border-gray-600
                      peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"
            ></div>
          </label>
        </div>
      </div>
      {/* Components Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Blocks className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold">Componentes</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Arrastra estos componentes para estructurar tu formulario
        </p>

        <div className="space-y-2">
          <ComponentCard
            id="title-component"
            type="title"
            icon={<Type className="w-4 h-4 text-blue-600" />}
            title="Título"
            description="Añade un título a tu formulario"
            color="bg-blue-100"
          />
          <ComponentCard
            id="description-component"
            type="description"
            icon={<FileText className="w-4 h-4 text-green-600" />}
            title="Descripción"
            description="Añade texto descriptivo"
            color="bg-green-100"
          />
          <ComponentCard
            id="submit-component"
            type="submit"
            icon={<Send className="w-4 h-4 text-purple-600" />}
            title="Botón Enviar"
            description="Botón para enviar el formulario"
            color="bg-purple-100"
            isDisabled={hasSubmitButton}
          />
        </div>
      </div>

      <Separator className="my-6" />

      {/* Objects Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Database className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold">Objetos de Datos</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Arrastra los objetos para crear campos de formulario
        </p>
      </div>

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="text"
          placeholder={dictionary.searchPlaceholder}
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="space-y-3">
        {availableObjects.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-muted-foreground">
              {searchTerm ? (
                <div>
                  <p className="text-sm font-medium">
                    {dictionary.noResultsFound}
                  </p>
                  <p className="text-xs mt-1">
                    {dictionary.tryDifferentSearch}
                  </p>
                </div>
              ) : (
                <p className="text-sm">{dictionary.noObjectsAvailable}</p>
              )}
            </div>
          </div>
        ) : (
          availableObjects.map((object) => (
            <ObjectCard key={object.id} object={object} />
          ))
        )}
      </div>
    </div>
  );
};

export default ObjectsList;
