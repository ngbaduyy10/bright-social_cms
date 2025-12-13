import Admin from "@/models/admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Eye, UserRoundMinus } from "lucide-react";
import dayjs from "dayjs";
import { Checkbox } from "@/components/ui/checkbox";
import UserAvatar from "../atoms/UserAvatar";
import DefaultAvatar from "@/static/icons/default_avatar.png";
import { Button } from "../ui/button";
import CustomTooltip from "../atoms/CustomTooltip";
import { AdminRole } from "@/types";

interface AdminTableProps {
  admins: Admin[];
}

export default function AdminTable({ admins }: AdminTableProps) {
  const getRoleBadgeVariant = (role: AdminRole) => {
    return role === AdminRole.SUPER_ADMIN 
      ? "default" 
      : "secondary";
  };

  const getRoleBadgeClassName = (role: AdminRole) => {
    return role === AdminRole.SUPER_ADMIN
      ? "bg-purple-100 text-purple-800 border-purple-200"
      : "bg-blue-100 text-blue-800 border-blue-200";
  };

  const formatRole = (role: AdminRole) => {
    return role === AdminRole.SUPER_ADMIN ? "Super Admin" : "Admin";
  };

  return (
    <div className="w-full max-w-full bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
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
              <TableHead className="font-semibold text-center">Role</TableHead>
              <TableHead className="font-semibold text-center">Status</TableHead>
              <TableHead className="font-semibold text-center px-3 sticky right-0 bg-white z-10">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-gray-500">
                  No admins found.
                </TableCell>
              </TableRow>
            ) : (
              admins.map((admin) => (
                <TableRow
                  key={admin.id}
                  className="h-[60px] border-b border-gray-100 hover:bg-gray-100 group"
                >
                  <TableCell className="!px-3 sticky left-0 bg-white z-10 group-hover:bg-gray-100 transition-colors">
                    <Checkbox />
                  </TableCell>
                  <TableCell 
                    className="font-medium text-gray-900 sticky left-10 bg-white z-10 group-hover:bg-gray-100 transition-colors" 
                    style={{ boxShadow: "inset -1px 0 0 0 #e5e7eb" }}
                  >
                    <div className="flex items-center gap-3">
                      <UserAvatar image={admin.image || DefaultAvatar.src} className="w-8 h-8" />
                      <span>{admin.first_name} {admin.last_name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600">@{admin.username}</TableCell>
                  <TableCell className="text-gray-600">
                      {admin.email}
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {dayjs(admin.created_at).format('DD MMM YYYY, h:mm A')}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge 
                      variant={getRoleBadgeVariant(admin.role)}
                      className={getRoleBadgeClassName(admin.role)}
                    >
                      {formatRole(admin.role)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border ${
                      admin.is_active 
                        ? "text-green-800 border-green-200" 
                        : "text-red-800 border-red-200"
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        admin.is_active ? "bg-green-500" : "bg-red-500"
                      }`}></div>
                      <span className="text-xs">
                        {admin.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell 
                    className="text-center px-3 sticky right-0 bg-white z-10 group-hover:bg-gray-100 transition-colors" 
                    style={{ boxShadow: "inset 1px 0 0 0 #e5e7eb" }}
                  >
                    <div className="flex-center gap-[6px]">
                      <CustomTooltip content="View Details">
                        <Button variant="outline" className="h-9 w-9 border-none bg-primary text-white hover:bg-primary hover:text-white cursor-pointer">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </CustomTooltip>
                      <CustomTooltip content="Ban">
                        <Button variant="outline" className="h-9 w-9 border-none bg-secondary text-primary hover:bg-secondary hover:text-primary cursor-pointer">
                          <UserRoundMinus className="h-4 w-4" />
                        </Button>
                      </CustomTooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

