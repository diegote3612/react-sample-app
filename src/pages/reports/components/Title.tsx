import { getDictionary } from "../utils/functions";
import { useUiStore } from "@/store/uiStore";

const Title = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold">{dictionary.title}</h1>
      <p className="mt-2 text-sm">{dictionary.description}</p>
    </div>
  );
};

export default Title;
