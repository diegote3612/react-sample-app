import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { SearchX, Home } from "lucide-react";

const NotFoundPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <Card className="border-0 shadow-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
                <SearchX className="relative w-24 h-24 md:w-32 md:h-32 text-primary mx-auto" />
              </div>
            </div>

            {/* 404 Number */}
            <div className="space-y-2">
              <h1 className="text-8xl md:text-9xl font-black text-transparent bg-gradient-to-r from-primary to-blue-600 dark:from-primary dark:to-blue-400 bg-clip-text tracking-tight">
                404
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-600 dark:from-primary dark:to-blue-400 mx-auto rounded-full"></div>
            </div>

            {/* Title and Description */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100">
                Página no encontrada
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Lo sentimos, la página que estás buscando no existe o ha sido
                movida.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                onClick={handleGoHome}
                size="lg"
                className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary hover:to-blue-700 dark:from-primary dark:to-blue-500 dark:hover:from-primary dark:hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Home className="w-5 h-5 mr-2" />
                Ir al inicio
              </Button>
            </div>

            {/* Additional Info */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-500">
                Error 404 • Código de estado HTTP
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotFoundPage;
