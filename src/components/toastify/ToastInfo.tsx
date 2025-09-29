import { Info } from "lucide-react";

interface Props {
  title: string;
  description: string;
}

const ToastInfo = ({ title, description }: Props) => {
  return (
    <div
      className="grid grid-cols-8 bg-background dark:bg-accent w-full h-full p-4 rounded-lg border dark:border-accent border-background shadow-sm"
      style={{
        fontFamily: "Nunito, sans-serif",
      }}
    >
      <div className="col-span-1">
        <Info size={24} color="var(--primary)" className="mr-2" />
      </div>
      <div className="col-span-7">
        <h4 className="text-sm font-semibold text-primary">{title}</h4>
        <p className="text-sm text-muted-foreground dark:text-popover-foreground mt-2">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ToastInfo;
