import LoginForm from "./components/LoginForm";

import useLogin from "./hooks/useLogin";
import { useIsMobile } from "@/hooks/use-mobile";

import LoginBackground from "@/assets/img/login-background.png";

const LoginPage = () => {
  const isMobile = useIsMobile();

  const { handleSubmitMockLogin } = useLogin();

  return (
    <div
      className="grid min-h-svh lg:grid-cols-2"
      style={{
        background: isMobile
          ? "radial-gradient(circle, rgba(222,234,251,1) 0%, rgba(255,255,255,1) 100%)"
          : "none",
      }}
    >
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm mx-4">
            <LoginForm handleSubmitMockLogin={handleSubmitMockLogin} />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src={LoginBackground}
          alt="Login Background"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
};

export default LoginPage;
