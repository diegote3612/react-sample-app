import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

const Title = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold">{dictionary.title}</h1>
      <h6 className="mt-2">{dictionary.description}</h6>
    </div>
  );
};

export default Title;
