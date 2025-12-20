"use client";

import { useState } from "react";
import { useSWRConfig } from "swr";
import User from "@/models/user";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Eye, UserRoundMinus, UserRoundPlus } from "lucide-react";
import dayjs from "dayjs";
import { Checkbox } from "@/components/ui/checkbox";
import UserAvatar from "../atoms/UserAvatar";
import DefaultAvatar from "@/static/icons/default_avatar.png";
import { Button } from "../ui/button";
import CustomTooltip from "../atoms/CustomTooltip";
import UserDetailModal from "./UserDetailModal";
import { activateUser, deactivateUser } from "@/lib/actions/user.action";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface UserTableProps {
  users: User[];
}

export default function UserTable({ users }: UserTableProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState<Set<string>>(new Set());
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    userId: string | null;
    action: "activate" | "deactivate" | null;
    userName: string;
  }>({
    open: false,
    userId: null,
    action: null,
    userName: "",
  });
  const { mutate } = useSWRConfig();

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

  const handleOpenConfirmDialog = (user: User, action: "activate" | "deactivate") => {
    setConfirmDialog({
      open: true,
      userId: user.id,
      action,
      userName: `${user.first_name} ${user.last_name}`,
    });
  };

  const handleConfirmAction = async () => {
    if (!confirmDialog.userId || !confirmDialog.action) return;

    const userId = confirmDialog.userId;
    setConfirmDialog({ open: false, userId: null, action: null, userName: "" });

    if (loadingUsers.has(userId)) return;

    setLoadingUsers((prev) => new Set(prev).add(userId));
    
    try {
      const result = confirmDialog.action === "activate" 
        ? await activateUser(userId)
        : await deactivateUser(userId);
      
      if (result.success) {
        mutate((key) => typeof key === "string" && key.startsWith("/api/user"));
      } else {
        console.error(`Failed to ${confirmDialog.action} user:`, result.message);
        alert(result.message || `Failed to ${confirmDialog.action} user`);
      }
    } catch (error) {
      console.error(`Error ${confirmDialog.action}ing user:`, error);
      alert(`An error occurred while ${confirmDialog.action}ing the user`);
    } finally {
      setLoadingUsers((prev) => {
        const next = new Set(prev);
        next.delete(userId);
        return next;
      });
    }
  };

  return (
    <>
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
              <TableHead className="font-semibold text-center">Verified</TableHead>
              <TableHead className="font-semibold text-center">Status</TableHead>
              <TableHead className="font-semibold text-center px-3 sticky right-0 bg-white z-10">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-gray-500">
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow
                  key={user.id}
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
                      <UserAvatar image={user.image || DefaultAvatar.src} className="w-8 h-8" />
                      <span>{user.first_name} {user.last_name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600">@{user.username}</TableCell>
                  <TableCell className="text-gray-600">
                      {user.email}
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {dayjs(user.created_at).format('DD MMM YYYY, h:mm A')}
                  </TableCell>
                  <TableCell className="text-center">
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
                  </TableCell>
                  <TableCell className="text-center">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border ${
                      user.is_active 
                        ? "text-green-800 border-green-200" 
                        : "text-red-800 border-red-200"
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        user.is_active ? "bg-green-500" : "bg-red-500"
                      }`}></div>
                      <span className="text-xs">
                        {user.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell 
                    className="text-center px-3 sticky right-0 bg-white z-10 group-hover:bg-gray-100 transition-colors" 
                    style={{ boxShadow: "inset 1px 0 0 0 #e5e7eb" }}
                  >
                    <div className="flex-center gap-[6px]">
                      <CustomTooltip content="View Details">
                        <Button 
                          variant="outline" 
                          className="h-9 w-9 border-none bg-primary text-white hover:bg-primary hover:text-white cursor-pointer"
                          onClick={() => handleViewUser(user)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </CustomTooltip>
                      {user.is_active ? (
                        <CustomTooltip content="Ban">
                          <Button 
                            variant="outline" 
                            className="h-9 w-9 border-none bg-secondary text-primary hover:bg-secondary hover:text-primary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handleOpenConfirmDialog(user, "deactivate")}
                            disabled={loadingUsers.has(user.id)}
                          >
                            <UserRoundMinus className="h-4 w-4" />
                          </Button>
                        </CustomTooltip>
                      ) : (
                        <CustomTooltip content="Activate">
                          <Button 
                            variant="outline" 
                            className="h-9 w-9 border-none bg-green-500 text-white hover:bg-green-600 hover:text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handleOpenConfirmDialog(user, "activate")}
                            disabled={loadingUsers.has(user.id)}
                          >
                            <UserRoundPlus className="h-4 w-4" />
                          </Button>
                        </CustomTooltip>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>

    <UserDetailModal
      user={selectedUser}
      open={isDialogOpen}
      onOpenChange={setIsDialogOpen}
    />

    <AlertDialog open={confirmDialog.open} onOpenChange={(open) => {
      if (!open) {
        setConfirmDialog({ open: false, userId: null, action: null, userName: "" });
      }
    }}>
      <AlertDialogContent className="border-none">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {confirmDialog.action === "activate" ? "Activate User" : "Deactivate User"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {confirmDialog.action === "activate" 
              ? `Are you sure you want to activate ${confirmDialog.userName}? This will restore their access to the platform.`
              : `Are you sure you want to deactivate ${confirmDialog.userName}? This will ban their access to the platform.`
            }
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="border-border cursor-pointer">Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirmAction}
            className={confirmDialog.action === "activate" 
              ? "bg-green-500 hover:bg-green-600 cursor-pointer" 
              : "bg-red-500 hover:bg-red-600 cursor-pointer"
            }
          >
            {confirmDialog.action === "activate" ? "Activate" : "Deactivate"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  );
}