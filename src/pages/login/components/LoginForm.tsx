import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

import BJaguarLogo from "@/assets/icons/BJaguarLogo";

interface Props {
  handleSubmitMockLogin: (mockType: "admin" | "operator") => void;
}

const LoginForm = ({ handleSubmitMockLogin }: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).loginForm;

  return (
    <Card className="w-full">
      <CardContent className="flex flex-col items-center justify-center gap-2">
        <div className="flex w-full items-center justify-center space-x-3 mb-5">
          <BJaguarLogo />
          <h5 className="text-xl font-bold">BJaguar</h5>
        </div>
        <p className="text-2xl font-bold">{dictionary.title}</p>
        <p className="text-lg">{dictionary.subtitle}</p>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button
          id="sign-in-btn"
          className="w-full"
          onClick={() => handleSubmitMockLogin("admin")}
        >
          {dictionary.signIn} (Admin)
        </Button>

        <Button
          id="sign-in-btn"
          className="w-full"
          variant="outline"
          onClick={() => handleSubmitMockLogin("operator")}
        >
          {dictionary.signIn} (Operator)
        </Button>
      </CardFooter>
    </Card>
  );
};

export default LoginForm;
