import moment from "moment";
import { UseFormReturn } from "react-hook-form";

import ProjectManagement from "./ProjectManagement";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

import { ProjectType } from "@/services/interfaces/projects";
import { GeneralInfoFormDataType } from "../../interfaces/projects";
import DeleteModal from "./DeleteModal";

interface Props {
  project?: ProjectType;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  loadingDelete: boolean;
  loadingSubmit: boolean;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
  handleDeleteProject: (projectID: string) => void;
}

const InfoCard = ({
  project,
  generalInfoForm,
  loadingDelete,
  loadingSubmit,
  handleSubmitGeneralInfoForm,
  handleDeleteProject,
}: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).infoCard;

  return (
    <div className="col-span-1 md:col-span-12 lg:col-span-6 xl:col-span-5 border-1 border-border rounded-lg p-4 space-y-4">
      <div>
        <h6 className="text-xs font-bold">{dictionary.name}</h6>
        <span className="text-sm">{project?.name}</span>
      </div>
      <div>
        <h6 className="text-xs font-bold">{dictionary.description}</h6>
        <span className="text-sm">{project?.description}</span>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-6">
          <h6 className="text-xs font-bold">{dictionary.publishedVersion}</h6>
          <span className="text-sm">1.0</span>
        </div>
        <div className="col-span-6">
          <h6 className="text-xs font-bold">{dictionary.lastVersion}</h6>
          <span className="text-sm">1.1rc</span>
        </div>
      </div>
      <div>
        <h6 className="text-xs font-bold">{dictionary.createdBy}</h6>
        <span className="text-sm">{project?.user_id || "-"}</span>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-6">
          <h6 className="text-xs font-bold">{dictionary.createdDate}</h6>
          <span className="text-sm">
            {moment(project?.created_at).format("DD/MM/YYYY")}
          </span>
        </div>
        <div className="col-span-6">
          <h6 className="text-xs font-bold">{dictionary.lastUpdate}</h6>
          <span className="text-sm">
            {moment(project?.updated_at).format("DD/MM/YYYY")}
          </span>
        </div>
      </div>
      <div className="w-full space-x-4 mt-10 flex justify-start items-center">
        <ProjectManagement
          project={project}
          loadingSubmit={loadingSubmit}
          generalInfoForm={generalInfoForm}
          handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        />
        <DeleteModal
          project={project}
          loadingDelete={loadingDelete}
          handleDeleteProject={handleDeleteProject}
        />
      </div>
    </div>
  );
};

export default InfoCard;
