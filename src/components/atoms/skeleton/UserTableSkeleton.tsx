import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";

export default function UserTableSkeleton() {
  return (
    <div className="w-full max-w-full bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto main-scrollbar">
        <Table className="min-w-full">
          <TableHeader className="h-12">
            <TableRow className="border-b border-gray-200">
              <TableHead className="!px-3 sticky left-0 bg-white z-10">
                <Checkbox />
              </TableHead>
              <TableHead className="font-semibold sticky left-10 bg-white z-10">Full Name</TableHead>
              <TableHead className="font-semibold">Username</TableHead>
              <TableHead className="font-semibold">Email</TableHead>
              <TableHead className="font-semibold text-center">Joined Date</TableHead>
              <TableHead className="font-semibold text-center">Verified</TableHead>
              <TableHead className="font-semibold text-center">Status</TableHead>
              <TableHead className="font-semibold text-center px-3 sticky right-0 bg-white z-10">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow
                key={index}
                className="h-[60px] border-b border-gray-100"
              >
                <TableCell className="!px-3 sticky left-0 bg-white z-10">
                  <Skeleton className="w-4 h-4" />
                </TableCell>
                <TableCell 
                  className="sticky left-10 bg-white z-10" 
                  style={{ boxShadow: "inset -1px 0 0 0 #e5e7eb" }}
                >
                  <div className="flex items-center gap-3">
                    <Skeleton className="w-8 h-8 rounded-full" />
                    <Skeleton className="w-24 h-4" />
                  </div>
                </TableCell>
                <TableCell>
                  <Skeleton className="w-20 h-4" />
                </TableCell>
                <TableCell>
                  <Skeleton className="w-32 h-4" />
                </TableCell>
                <TableCell className="text-center">
                  <Skeleton className="w-28 h-4 mx-auto" />
                </TableCell>
                <TableCell className="text-center">
                  <Skeleton className="w-16 h-6 rounded-full mx-auto" />
                </TableCell>
                <TableCell className="text-center">
                  <Skeleton className="w-20 h-6 rounded-full mx-auto" />
                </TableCell>
                <TableCell 
                  className="text-center px-3 sticky right-0 bg-white z-10" 
                  style={{ boxShadow: "inset 1px 0 0 0 #e5e7eb" }}
                >
                  <div className="flex justify-center gap-2">
                    <Skeleton className="w-9 h-9" />
                    <Skeleton className="w-9 h-9" />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
