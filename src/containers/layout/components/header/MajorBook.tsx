import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "@/containers/layout/utils/functions";

import { BookOpenText } from "lucide-react";

const MajorBook = () => {
  const navigate = useNavigate();

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).header;

  return (
    <Button
      id="major-book-btn"
      variant="outline"
      onClick={() => navigate("/reports")}
    >
      <BookOpenText />
      <span className="hidden sm:block">{dictionary.majorBook}</span>
    </Button>
  );
};

export default MajorBook;
