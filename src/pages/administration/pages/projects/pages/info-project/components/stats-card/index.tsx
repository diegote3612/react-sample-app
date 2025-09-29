import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

const StatsCard = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).statsCard;

  return (
    <div className="grid grid-cols-12 gap-4 gap-y-8">
      <div className="flex items-center justify-center flex-col col-span-4">
        <h6 className="text-2xl font-bold">12</h6>
        <span className="text-sm text-center">{dictionary.views}</span>
      </div>
      <div className="flex items-center justify-center flex-col col-span-4">
        <h6 className="text-2xl font-bold">123</h6>
        <span className="text-sm text-center">{dictionary.roles}</span>
      </div>
      <div className="flex items-center justify-center flex-col col-span-4">
        <h6 className="text-2xl font-bold">143</h6>
        <span className="text-sm text-center">{dictionary.objectsTypes}</span>
      </div>
      <div className="flex items-center justify-center flex-col col-span-4">
        <h6 className="text-2xl font-bold">2.0</h6>
        <span className="text-sm text-center">
          {dictionary.publishedVersion}
        </span>
      </div>
      <div className="flex items-center justify-center flex-col col-span-4">
        <h6 className="text-2xl font-bold">2.3-rc</h6>
        <span className="text-sm text-center">{dictionary.lastVersion}</span>
      </div>
      <div className="flex items-center justify-center flex-col col-span-4">
        <h6 className="text-2xl font-bold">QA</h6>
        <span className="text-sm text-center">{dictionary.environment}</span>
      </div>
    </div>
  );
};

export default StatsCard;
