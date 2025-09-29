import { ProjectType } from "@/services/interfaces/projects";

interface Props {
  project?: ProjectType;
}

const Title = ({ project }: Props) => {
  return (
    <div className="my-4">
      <h1 className="text-2xl font-semibold">{project?.name}</h1>
    </div>
  );
};

export default Title;
