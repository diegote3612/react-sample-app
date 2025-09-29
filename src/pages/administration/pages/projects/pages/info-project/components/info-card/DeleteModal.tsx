import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";

import { getDictionary } from "../../utils/functions";
import { useUiStore } from "@/store/uiStore";

import { ProjectType } from "@/services/interfaces/projects";
import { Loader2 } from "lucide-react";

interface Props {
  project?: ProjectType;
  loadingDelete: boolean;
  handleDeleteProject: (projectID: string) => void;
}

const DeleteModal = ({
  project,
  loadingDelete,
  handleDeleteProject,
}: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button id={`delete-${project?.id}`} variant="destructive">
          {dictionary.infoCard.delete}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle />
        <DialogDescription />
        <h5 className="text-lg font-bold">{dictionary.deleteModal.title}</h5>
        <p>{dictionary.deleteModal.description}</p>
        <div className="flex justify-between mt-6">
          <DialogClose asChild>
            <Button id={`cancel-${project?.id}`} variant="outline">
              {dictionary.deleteModal.cancel}
            </Button>
          </DialogClose>
          <Button
            id={`delete-${project?.id}`}
            type="submit"
            variant="destructive"
            disabled={loadingDelete}
            onClick={() => handleDeleteProject(project?.id ?? "")}
          >
            {loadingDelete && <Loader2 className="animate-spin" />}
            {dictionary.deleteModal.delete}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;
