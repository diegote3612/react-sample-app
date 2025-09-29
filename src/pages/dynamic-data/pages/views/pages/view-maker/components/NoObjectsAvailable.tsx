import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { getDictionary } from "../utils/functions";
import { useUiStore } from "@/store/uiStore";

import { Database } from "lucide-react";

const NoObjectsAvailable = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).noObjectsAvailable;

  return (
    <div className="h-screen flex items-center justify-center bg-background">
      <Card className="w-96">
        <CardHeader className="text-center">
          <Database className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <CardTitle>{dictionary.title}</CardTitle>
          <CardDescription>{dictionary.description}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default NoObjectsAvailable;
