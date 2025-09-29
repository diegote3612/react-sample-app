import { Skeleton } from "@/components/ui/skeleton";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

import { ViewType } from "@/services/interfaces/views";

interface Props {
  loadingView: boolean;
  viewData?: ViewType;
}

const Title = ({ loadingView, viewData }: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        {dictionary.title}{" "}
        {loadingView ? <Skeleton className="h-6 w-32" /> : viewData?.name}
      </h1>
      <h6 className="mt-2">
        {loadingView ? (
          <Skeleton className="h-4 w-2/4" />
        ) : (
          viewData?.description
        )}
      </h6>
    </div>
  );
};

export default Title;
