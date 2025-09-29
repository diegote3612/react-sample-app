import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const LoadingSkeleton = () => {
  return (
    <div className="h-screen flex bg-background">
      {/* Left Side Skeleton */}
      <div className="flex-1 p-6 border-r">
        <div className="h-full flex items-center justify-center">
          <div className="text-center space-y-4">
            <Skeleton className="w-32 h-32 mx-auto rounded-lg" />
            <Skeleton className="h-6 w-48 mx-auto" />
            <Skeleton className="h-4 w-64 mx-auto" />
          </div>
        </div>
      </div>

      {/* Right Side Skeleton */}
      <div className="w-80 p-6 bg-muted/30 overflow-y-auto">
        <div className="mb-6 space-y-2">
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-4 w-56" />
        </div>

        <div className="space-y-3">
          {[...Array(4)].map((_, index) => (
            <Card key={index} className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-6 w-16" />
                </div>
                <Skeleton className="h-4 w-20" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-14" />
                </div>
                <Skeleton className="h-3 w-32" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
