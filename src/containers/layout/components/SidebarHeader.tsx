import BJaguarLogo from "@/assets/icons/BJaguarLogo";

const SidebarHeader = () => {
  return (
    <div className="flex w-full px-4 items-center justify-start pt-2 h-16 space-x-4">
      <div className="flex w-full items-center justify-start space-x-3">
        <BJaguarLogo />
        <h5 className="text-xl font-bold text-foreground">BJaguar</h5>
      </div>
    </div>
  );
};

export default SidebarHeader;
