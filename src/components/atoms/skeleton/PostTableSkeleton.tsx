import { Skeleton } from "@/components/ui/skeleton";

export default function PostTableSkeleton() {
  return (
    <div className="w-full max-w-full bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto main-scrollbar">
        <div className="min-w-full">
          {/* Header */}
          <div className="h-12 border-b border-gray-200 flex items-center px-3">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-16 ml-6" />
            <Skeleton className="h-4 w-20 ml-4" />
            <Skeleton className="h-4 w-16 ml-4" />
            <Skeleton className="h-4 w-24 ml-4" />
            <Skeleton className="h-4 w-20 ml-4" />
            <Skeleton className="h-4 w-16 ml-4" />
          </div>
          
          {/* Rows */}
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="h-[60px] border-b border-gray-100 flex items-center px-3">
              <Skeleton className="h-4 w-4" />
              <div className="flex items-center gap-3 ml-6">
                <Skeleton className="w-8 h-8 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-4 w-20 ml-4" />
              <Skeleton className="h-4 w-12 ml-4" />
              <Skeleton className="h-4 w-32 ml-4" />
              <Skeleton className="h-4 w-20 ml-4" />
              <div className="flex gap-2 ml-4">
                <Skeleton className="h-9 w-9" />
                <Skeleton className="h-9 w-9" />
                <Skeleton className="h-9 w-9" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
