"use client";

import useSWR from "swr";
import { useSearchParams } from "next/navigation";
import { ApiResponse } from "@/dto/apiResponse.dto";
import Post from "@/models/post";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function PostPage() {
  const searchParams = useSearchParams();
  const allParams = Object.fromEntries(searchParams.entries());
  const queryString = new URLSearchParams(allParams).toString();
  const url = `/api/post${queryString && `?${queryString}`}`;

  const { data } = useSWR<ApiResponse<Post[]>>(url, fetcher);
  
  return (
    <div>
      <h1>Posts</h1>
    </div>
  );
}