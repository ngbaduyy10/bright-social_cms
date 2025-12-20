"use client";

import Admin from "@/models/admin";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import dayjs from "dayjs";
import UserAvatar from "../atoms/UserAvatar";
import DefaultAvatar from "@/static/icons/default_avatar.png";
import { AdminRole } from "@/types";

interface AdminDetailModalProps {
  admin: Admin | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AdminDetailModal({
  admin,
  open,
  onOpenChange,
}: AdminDetailModalProps) {
  if (!admin) return null;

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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto main-scrollbar border-none">
        <DialogHeader className="gap-1">
          <DialogTitle className="text-2xl font-semibold">Admin Details</DialogTitle>
          <DialogDescription>
            Complete information about the admin
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-start gap-4 pb-4 border-b border-border">
            <UserAvatar
              image={admin.image || DefaultAvatar.src}
              className="w-20 h-20"
            />
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">
                {admin.first_name} {admin.last_name}
              </h3>
              <p className="text-gray-600">@{admin.username}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge
                  variant={getRoleBadgeVariant(admin.role)}
                  className={getRoleBadgeClassName(admin.role)}
                >
                  {formatRole(admin.role)}
                </Badge>
                <div
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border ${
                    admin.is_active
                      ? "text-green-800 border-green-200"
                      : "text-red-800 border-red-200"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      admin.is_active ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <span className="text-xs">
                    {admin.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-900">{admin.email}</p>
            </div>

            {admin.gender && (
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Gender</label>
                <p className="text-gray-900 capitalize">{admin.gender}</p>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Admin ID</label>
              <p className="text-gray-900 font-mono text-sm">{admin.id}</p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Joined Date</label>
              <p className="text-gray-900">
                {dayjs(admin.created_at).format("DD MMM YYYY, h:mm A")}
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Last Updated</label>
              <p className="text-gray-900">
                {dayjs(admin.updated_at).format("DD MMM YYYY, h:mm A")}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
