import { useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { getDictionary } from "../../utils/functions";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";

import { LogOut, UserCircle } from "lucide-react";

const ProfileDropdown = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).header.profileDropdown;

  const logout = useAuthStore((state) => state.logout);

  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild className="p-2">
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="justify-between border-none shadow-none w-fit h-fit hover:bg-muted"
        >
          <div className="w-7 h-7">
            <Avatar className="border-2 w-full h-full">
              <AvatarImage
                src="https://github.com/diegoanazco79.png"
                alt="@diegoanazco79"
              />
              <AvatarFallback>DA</AvatarFallback>
            </Avatar>
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="bottom"
        className="flex flex-col px-0 py-2 space-y-1 bg-popover w-[150px] mr-3 sm:mr-0 sm:w-[200px]"
      >
        <Button
          id="profile-btn"
          variant="ghost"
          className="flex justify-start rounded-none hover:bg-muted font-normal text-popover-foreground dark:text-popover-foreground"
        >
          <UserCircle
            style={{ width: 24, height: 24 }}
            className="mr-2 text-muted-foreground dark:text-popover-foreground"
          />
          <span>{dictionary.profile}</span>
        </Button>
        <Button
          id="logout-btn"
          variant="ghost"
          className="flex justify-start rounded-none hover:bg-muted font-normal text-popover-foreground dark:text-popover-foreground"
          onClick={logout}
        >
          <LogOut
            style={{ width: 24, height: 24 }}
            className="mr-2 text-muted-foreground dark:text-popover-foreground"
          />
          <span>{dictionary.logout}</span>
        </Button>
      </PopoverContent>
    </Popover>
  );
};

export default ProfileDropdown;
