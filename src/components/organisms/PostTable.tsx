"use client";

import { useState } from "react";
import { useSWRConfig } from "swr";
import Post from "@/models/post";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArchiveRestore, Eye, Trash2 } from "lucide-react";
import dayjs from "dayjs";
import { Checkbox } from "@/components/ui/checkbox";
import UserAvatar from "../atoms/UserAvatar";
import DefaultAvatar from "@/static/icons/default_avatar.png";
import { Button } from "../ui/button";
import CustomTooltip from "../atoms/CustomTooltip";
import PostDetailModal from "./PostDetailModal";
import { activatePost, deactivatePost } from "@/lib/actions/post.action";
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

interface PostTableProps {
  posts: Post[];
}

export default function PostTable({ posts }: PostTableProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loadingPosts, setLoadingPosts] = useState<Set<string>>(new Set());
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    postId: string | null;
    action: "activate" | "deactivate" | null;
    postContent: string;
  }>({
    open: false,
    postId: null,
    action: null,
    postContent: "",
  });
  const { mutate } = useSWRConfig();

  const handleViewPost = (post: Post) => {
    setSelectedPost(post);
    setIsDialogOpen(true);
  };

  const handleOpenConfirmDialog = (post: Post, action: "activate" | "deactivate") => {
    setConfirmDialog({
      open: true,
      postId: post.id,
      action,
      postContent: post.content || "this post",
    });
  };

  const handleConfirmAction = async () => {
    if (!confirmDialog.postId || !confirmDialog.action) return;

    const postId = confirmDialog.postId;
    setConfirmDialog({ open: false, postId: null, action: null, postContent: "" });

    if (loadingPosts.has(postId)) return;

    setLoadingPosts((prev) => new Set(prev).add(postId));
    
    try {
      const result = confirmDialog.action === "activate" 
        ? await activatePost(postId)
        : await deactivatePost(postId);
      
      if (result.success) {
        mutate((key) => typeof key === "string" && key.startsWith("/api/post"));
      } else {
        console.error(`Failed to ${confirmDialog.action} post:`, result.message);
        alert(result.message || `Failed to ${confirmDialog.action} post`);
      }
    } catch (error) {
      console.error(`Error ${confirmDialog.action}ing post:`, error);
      alert(`An error occurred while ${confirmDialog.action}ing the post`);
    } finally {
      setLoadingPosts((prev) => {
        const next = new Set(prev);
        next.delete(postId);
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
              <TableHead className="font-semibold sticky left-10 bg-white z-10">User</TableHead>
              <TableHead className="font-semibold">Username</TableHead>
              <TableHead className="font-semibold text-center">Media</TableHead>
              <TableHead className="font-semibold text-center">Content</TableHead>
              <TableHead className="font-semibold text-center">Created At</TableHead>
              <TableHead className="font-semibold text-center">Status</TableHead>
              <TableHead className="font-semibold text-center px-3 sticky right-0 bg-white z-10">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-gray-500">
                  No posts found.
                </TableCell>
              </TableRow>
            ) : (
              posts.map((post) => (
                <TableRow
                  key={post.id}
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
                      <UserAvatar image={post.user.image || DefaultAvatar.src} className="w-8 h-8" />
                      <span>{post.user.first_name} {post.user.last_name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600">@{post.user.username}</TableCell>
                  <TableCell className="text-gray-600">
                    {post.media && post.media.length > 0 ? (
                      <div className="flex-center gap-2">
                        {post.media
                          .filter(media => media.order === 1)
                          .slice(0, 1)
                          .map((media) => (
                            <div key={media.id} className="relative">
                              {media.type === 'image' ? (
                                <img 
                                  src={media.url} 
                                  alt="Post media" 
                                  className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                                />
                              ) : (
                                <div className="w-12 h-12 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                                  <span className="text-xs text-gray-500">Video</span>
                                </div>
                              )}
                            </div>
                          ))}
                        {post.media.filter(media => media.order === 1).length === 0 && (
                          <span className="text-gray-400 text-sm">No media</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">No media</span>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-600 max-w-[240px]">
                    <div className="truncate">
                      {post.content || 'No content'}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {dayjs(post.created_at).format('DD MMM YYYY, h:mm A')}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border ${
                      post.is_active 
                        ? "text-green-800 border-green-200" 
                        : "text-red-800 border-red-200"
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        post.is_active ? "bg-green-500" : "bg-red-500"
                      }`}></div>
                      <span className="text-xs">
                        {post.is_active ? "Active" : "Inactive"}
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
                          onClick={() => handleViewPost(post)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </CustomTooltip>
                      {post.is_active ? (
                        <CustomTooltip content="Inactive">
                          <Button 
                            variant="outline" 
                            className="h-9 w-9 border-none bg-red-500 text-white hover:bg-red-600 hover:text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handleOpenConfirmDialog(post, "deactivate")}
                            disabled={loadingPosts.has(post.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </CustomTooltip>
                      ) : (
                        <CustomTooltip content="Activate">
                          <Button 
                            variant="outline" 
                            className="h-9 w-9 border-none bg-green-500 text-white hover:bg-green-600 hover:text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handleOpenConfirmDialog(post, "activate")}
                            disabled={loadingPosts.has(post.id)}
                          >
                            <ArchiveRestore className="h-4 w-4" />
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

    <PostDetailModal
      post={selectedPost}
      open={isDialogOpen}
      onOpenChange={setIsDialogOpen}
    />

    <AlertDialog open={confirmDialog.open} onOpenChange={(open) => {
      if (!open) {
        setConfirmDialog({ open: false, postId: null, action: null, postContent: "" });
      }
    }}>
      <AlertDialogContent className="border-none">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {confirmDialog.action === "activate" ? "Activate Post" : "Deactivate Post"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {confirmDialog.action === "activate" 
              ? `Are you sure you want to activate this post? This will restore the post's visibility on the platform.`
              : `Are you sure you want to deactivate this post? This will hide the post from the platform.`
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