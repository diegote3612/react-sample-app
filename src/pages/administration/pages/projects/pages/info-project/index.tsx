import useProjectInfo from "./hooks/useProjectInfo";

import Breadcrumb from "./components/Breadcrumb";
import InfoCard from "./components/info-card";
import StatsCard from "./components/stats-card";
import Title from "./components/Title";

const ProjectInfoPage = () => {
  const {
    loadingProjectInfo,
    projectInfo,
    generalInfoForm,
    loadingDelete,
    loadingSubmit,
    handleSubmitGeneralInfoForm,
    handleDeleteProject,
  } = useProjectInfo();

  return (
    <div>
      <Breadcrumb />
      {loadingProjectInfo ? (
        <span>Loading</span>
      ) : (
        <div>
          <Title project={projectInfo} />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <InfoCard
              project={projectInfo}
              generalInfoForm={generalInfoForm}
              loadingDelete={loadingDelete}
              loadingSubmit={loadingSubmit}
              handleDeleteProject={handleDeleteProject}
              handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
            />
            <div className="col-span-1 md:col-span-12 lg:col-span-6 xl:col-span-7 border border-border rounded-lg h-65 lg:h-1/2 p-10">
              <StatsCard />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectInfoPage;
