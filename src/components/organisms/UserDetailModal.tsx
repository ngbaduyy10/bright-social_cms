"use client";

import User from "@/models/user";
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

interface UserDetailModalProps {
  user: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UserDetailModal({
  user,
  open,
  onOpenChange,
}: UserDetailModalProps) {
  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto main-scrollbar border-none">
        <DialogHeader className="gap-1">
          <DialogTitle className="text-2xl font-semibold">User Details</DialogTitle>
          <DialogDescription>
            Complete information about the user
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-start gap-4 pb-4 border-b border-border">
            <UserAvatar
              image={user.image || DefaultAvatar.src}
              className="w-20 h-20"
            />
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">
                {user.first_name} {user.last_name}
              </h3>
              <p className="text-gray-600">@{user.username}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge
                  variant={user.is_verified ? "default" : "secondary"}
                  className={`${
                    user.is_verified
                      ? "bg-green-100 text-green-800 border-green-200"
                      : "bg-gray-100 text-gray-600 border-gray-200"
                  }`}
                >
                  {user.is_verified ? "Verified" : "Unverified"}
                </Badge>
                <div
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border ${
                    user.is_active
                      ? "text-green-800 border-green-200"
                      : "text-red-800 border-red-200"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      user.is_active ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <span className="text-xs">
                    {user.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {user.cover_image && (
            <div className="space-y-1 pb-4 border-b border-border">
              <label className="text-sm font-medium text-gray-500">Cover Image</label>
              <img
                src={user.cover_image}
                alt="Cover"
                className="w-full h-48 object-cover rounded-lg border border-gray-200"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-900">{user.email}</p>
            </div>

            {user.phone && (
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Phone</label>
                <p className="text-gray-900">{user.phone}</p>
              </div>
            )}

            {user.gender && (
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Gender</label>
                <p className="text-gray-900 capitalize">{user.gender}</p>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">User ID</label>
              <p className="text-gray-900 font-mono text-sm">{user.id}</p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Joined Date</label>
              <p className="text-gray-900">
                {dayjs(user.created_at).format("DD MMM YYYY, h:mm A")}
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Last Updated</label>
              <p className="text-gray-900">
                {dayjs(user.updated_at).format("DD MMM YYYY, h:mm A")}
              </p>
            </div>
          </div>

          {user.bio && (
            <div className="space-y-1 pt-4 border-t border-border">
              <label className="text-sm font-medium text-gray-500">Bio</label>
              <p className="text-gray-900 whitespace-pre-wrap">{user.bio}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
