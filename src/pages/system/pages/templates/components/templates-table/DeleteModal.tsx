import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Trash2 } from "lucide-react";
import { Language } from "../../utils/dictionary/language_en";
import { TemplateType } from "@/services/interfaces/templates";

interface Props {
  template: TemplateType;
  dictionary: Language;
}

const DeleteModal = ({ template, dictionary }: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          id={`delete-${template.id}`}
          size="sm"
          variant="outline"
          className="rounded-full"
        >
          <Trash2 color="var(--destructive)" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <h5 className="text-lg font-bold">
          {dictionary.templatesTable.deleteModal.title}
        </h5>
        <p>{dictionary.templatesTable.deleteModal.description}</p>
        <div className="flex justify-between mt-6">
          <DialogClose asChild>
            <Button variant="outline">
              {dictionary.templatesTable.deleteModal.cancel}
            </Button>
          </DialogClose>
          <Button type="submit" variant="destructive">
            {dictionary.templatesTable.deleteModal.delete}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;
