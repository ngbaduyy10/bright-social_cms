"use client";

import { useState, useEffect } from "react";
import Post from "@/models/post";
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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { MediaType } from "@/types";

interface PostDetailModalProps {
  post: Post | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PostDetailModal({
  post,
  open,
  onOpenChange,
}: PostDetailModalProps) {
  if (!post) return null;

  const sortedMedia = post.media
    ? [...post.media].sort((a, b) => a.order - b.order)
    : [];

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border-none main-scrollbar">
        <DialogHeader className="gap-1">
          <DialogTitle className="text-2xl font-semibold">Post Details</DialogTitle>
          <DialogDescription>
            Complete information about the post
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-start gap-4 pb-4 border-b border-border">
            <UserAvatar
              image={post.user.image || DefaultAvatar.src}
              className="w-16 h-16"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">
                {post.user.first_name} {post.user.last_name}
              </h3>
              <p className="text-gray-600">@{post.user.username}</p>
              <div className="flex items-center gap-2 mt-2">
                {post.user.is_verified && (
                  <Badge
                    variant="default"
                    className="bg-green-100 text-green-800 border-green-200"
                  >
                    Verified
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {post.content && (
            <div className="space-y-2 pb-4 border-b border-border">
              <label className="text-sm font-medium text-gray-500">Content</label>
              <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">
                {post.content}
              </p>
            </div>
          )}

          {sortedMedia.length > 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-500">
                Media ({sortedMedia.length})
              </label>
              <div className="relative">
                <Carousel
                  setApi={setApi}
                  opts={{
                    align: "start",
                    loop: false,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {sortedMedia.map((media) => (
                      <CarouselItem key={media.id}>
                        <div className="w-full">
                          {media.type === MediaType.IMAGE && (
                            <img
                              src={media.url}
                              alt={`Post media ${media.order}`}
                              className="w-full h-auto object-contain rounded-lg border border-gray-200 max-h-[500px]"
                            />
                          )}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {sortedMedia.length > 1 && (
                    <>
                      <CarouselPrevious className="left-2 border-none cursor-pointer text-primary hover:bg-primary hover:text-white" />
                      <CarouselNext className="right-2 border-none cursor-pointer text-primary hover:bg-primary hover:text-white" />
                    </>
                  )}
                </Carousel>
                {sortedMedia.length > 1 && (
                  <div className="flex justify-center gap-2 mt-4">
                    {sortedMedia.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => api?.scrollTo(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          current === index
                            ? "bg-primary"
                            : "bg-gray-300"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Post ID</label>
              <p className="text-gray-900 font-mono text-sm">{post.id}</p>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-500">Status</label>
              <div
                className={`w-fit inline-flex items-center gap-1 px-2 py-1 rounded-full border ${
                  post.is_active
                    ? "text-green-800 border-green-200"
                    : "text-red-800 border-red-200"
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    post.is_active ? "bg-green-500" : "bg-red-500"
                  }`}
                ></div>
                <span className="text-xs">
                  {post.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Created At</label>
              <p className="text-gray-900">
                {dayjs(post.created_at).format("DD MMM YYYY, h:mm A")}
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-500">Last Updated</label>
              <p className="text-gray-900">
                {dayjs(post.updated_at).format("DD MMM YYYY, h:mm A")}
              </p>
            </div>

            {sortedMedia.length > 0 && (
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-500">Media Count</label>
                <p className="text-gray-900">
                  {sortedMedia.length} {sortedMedia.length === 1 ? "item" : "items"}
                </p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

