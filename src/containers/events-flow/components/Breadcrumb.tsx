import { useNavigate } from "react-router";

import {
  Breadcrumb as BreadcrumbShadcn,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

const Breadcrumb = () => {
  const navigate = useNavigate();

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  return (
    <BreadcrumbShadcn className="mb-4">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            onClick={() => {
              navigate("/dynamic-data/events-modeler");
            }}
          >
            {dictionary.breadcrumbs.events}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{dictionary.breadcrumbs.eventsInfo}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </BreadcrumbShadcn>
  );
};

export default Breadcrumb;
