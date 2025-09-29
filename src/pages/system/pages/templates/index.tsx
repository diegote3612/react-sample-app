import TemplateTable from "./components/templates-table/TemplateTable";
import Title from "./components/Title";

import useTemplates from "./hooks/useTemplates";
import { useUiStore } from "@/store/uiStore";
import { getTemplatesTableColumns, getDictionary } from "./utils/functions";

const TemplatesPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    loadingTemplates,
    generalInfoForm,
    templatesData,
    rolesForm,
    handleSubmitGeneralInfoForm,
    handleSubmitRolesForm,
  } = useTemplates();

  return (
    <div>
      <Title />
      <TemplateTable
        loadingTemplates={loadingTemplates}
        columns={getTemplatesTableColumns(
          dictionary,
          generalInfoForm,
          rolesForm,
          handleSubmitGeneralInfoForm,
          handleSubmitRolesForm,
        )}
        data={templatesData?.data || []}
        generalInfoForm={generalInfoForm}
        rolesForm={rolesForm}
        handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        handleSubmitRolesForm={handleSubmitRolesForm}
      />
    </div>
  );
};

export default TemplatesPage;
