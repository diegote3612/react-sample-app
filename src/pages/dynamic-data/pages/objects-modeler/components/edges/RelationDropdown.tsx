import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Trash2 } from "lucide-react";

interface RelationDropdownProps {
  position: { x: number; y: number };
  onRelationChange?: (relationType: string) => void;
  onDelete?: () => void;
  currentRelationType?: string;
  autoOpen?: boolean;
}

const RelationDropdown = ({
  position,
  onRelationChange,
  onDelete,
  currentRelationType,
  autoOpen = true,
}: RelationDropdownProps) => {
  // Get relation label based on type
  const getRelationLabel = () => {
    switch (currentRelationType) {
      case "one-to-one":
        return "1:1";
      case "one-to-many":
        return "1:N";
      case "many-to-one":
        return "N:1";
      case "many-to-many":
        return "N:N";
      default:
        return "1:N";
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        zIndex: 1000,
      }}
    >
      <DropdownMenu defaultOpen={autoOpen}>
        <DropdownMenuTrigger asChild>
          <Button className="h-7 w-7" variant="outline">
            {getRelationLabel()}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-42 px-2">
          <DropdownMenuItem
            onClick={() => onRelationChange?.("one-to-one")}
            className={currentRelationType === "one-to-one" ? "bg-muted" : ""}
          >
            1:1
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onRelationChange?.("one-to-many")}
            className={currentRelationType === "one-to-many" ? "bg-muted" : ""}
          >
            1:N
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onRelationChange?.("many-to-one")}
            className={currentRelationType === "many-to-one" ? "bg-muted" : ""}
          >
            N:1
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onRelationChange?.("many-to-many")}
            className={currentRelationType === "many-to-many" ? "bg-muted" : ""}
          >
            N:N
          </DropdownMenuItem>
          <div className="border-t my-1" />
          <DropdownMenuItem onClick={onDelete}>
            <Trash2 className="h-4 w-4 mr-2" /> Eliminar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default RelationDropdown;
