import { toast } from "react-toastify";
import { useUiStore } from "@/store/uiStore";

import ToastError from "@/components/toastify/ToastError";
import ToastInfo from "@/components/toastify/ToastInfo";
import ToastSuccess from "@/components/toastify/ToastSuccess";
import ToastWarning from "@/components/toastify/ToastWarning";

const ln_es = {
  success: "Éxito",
  error: "Error",
  info: "Información",
  warning: "Advertencia",
};

const ln_en = {
  success: "Success",
  error: "Error",
  info: "Info",
  warning: "Warning",
};

/**
 * Returns the dictionary structure according to the current language
 * @param language - The language to use
 * @returns The dictionary of the app
 **/
const getDictionary = (language: string) => {
  switch (language) {
    case "es":
      return ln_es;
    case "en":
      return ln_en;
    default:
      return ln_es;
  }
};

/**
 * Show a toast message
 * @param type The type of toast
 * @param message The message of the toast
 */
export const showToast = (
  type: "success" | "error" | "info" | "warning",
  message: string,
) => {
  const language = useUiStore.getState().language;
  const dictionary = getDictionary(language);

  switch (type) {
    case "success":
      return toast(
        ToastSuccess({ title: dictionary.success, description: message }),
      );
    case "error":
      return toast(
        ToastError({ title: dictionary.error, description: message }),
      );
    case "info":
      return toast(ToastInfo({ title: dictionary.info, description: message }));
    case "warning":
      return toast(
        ToastWarning({ title: dictionary.warning, description: message }),
      );

    default:
      return toast(
        ToastSuccess({ title: dictionary.success, description: message }),
      );
  }
};
