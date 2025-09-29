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
    <BreadcrumbShadcn>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            onClick={() => {
              navigate("/administration/projects");
            }}
          >
            {dictionary.breadcrumbs.projects}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{dictionary.breadcrumbs.projectInfo}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </BreadcrumbShadcn>
  );
};

export default Breadcrumb;
