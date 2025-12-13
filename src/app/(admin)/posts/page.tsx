"use client";

import useSWR from "swr";
import { useRouter, useSearchParams } from "next/navigation";
import { ApiResponse } from "@/dto/apiResponse.dto";
import Post from "@/models/post";
import PostTable from "@/components/organisms/PostTable";
import PostTableSkeleton from "@/components/atoms/skeleton/PostTableSkeleton";
import Pagination from "@/components/molecules/Pagination";
import SearchInput from "@/components/molecules/SearchInput";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function PostPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allParams = Object.fromEntries(searchParams.entries());
  const queryString = new URLSearchParams(allParams).toString();
  const url = `/api/post${queryString && `?${queryString}`}`;

  const { data, isLoading } = useSWR<ApiResponse<Post[]>>(url, fetcher);

  const handleFilter = (query: string, value: string) => {
    if (value === '') {
      return;
    }
    
    const newParams = new URLSearchParams(allParams);

    if (query !== 'page') {
      newParams.delete('page');
      newParams.set(query, value);
    } else {
      newParams.set('page', value);
    }

    router.push(`/posts?${newParams.toString()}`);
  }
  
  return (
    <div>
      <h1 className="text-3xl font-bold">Posts Management</h1>
      <p className="text-muted-foreground">Manage your posts and their content here</p>
      
      <div className="mt-6 flex flex-col gap-4">
        <SearchInput 
          className="max-w-sm border border-border rounded-md shadow-sm" 
          classNameInput="bg-white border border-border rounded-md" 
          onSubmit={(keyword) => handleFilter('keyword', keyword)}
        />
        {isLoading ? (
          <PostTableSkeleton />
        ) : (
          <>
            <PostTable posts={data?.data || []} />
            {data?.data && data?.data.length > 1 && (
              <div className="flex justify-end mt-2">
                <Pagination 
                  totalPages={data?.meta?.totalPages || 0} 
                  currentPage={data?.meta?.page || 1} 
                  onPageChange={(page) => handleFilter('page', page.toString())} 
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}