"use client";

import useSWR from "swr";
import { useRouter, useSearchParams } from "next/navigation";
import { ApiResponse } from "@/dto/apiResponse.dto";
import User from "@/models/user";
import UserTable from "@/components/organisms/UserTable";
import Pagination from "@/components/molecules/Pagination";
import SearchInput from "@/components/molecules/SearchInput";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function UserPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allParams = Object.fromEntries(searchParams.entries());
  const queryString = new URLSearchParams(allParams).toString();
  const url = `/api/user${queryString && `?${queryString}`}`;
  
  const { data, isLoading } = useSWR<ApiResponse<User[]>>(url, fetcher);

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold">Users Management</h1>
        <p className="text-muted-foreground">Manage your users and their permissions here</p>
        <div className="mt-6">
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  const handleFilter = (query: string, value: string) => {
    const newParams = new URLSearchParams(allParams);

    if (query !== 'page') {
      newParams.delete('page');
      newParams.set(query, value);
    } else {
      newParams.set('page', value);
    }

    router.push(`/users?${newParams.toString()}`);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Users Management</h1>
      <p className="text-muted-foreground">Manage your users and their permissions here</p>
      
      <div className="mt-6 flex flex-col gap-4">
        <SearchInput 
          className="max-w-lg border border-border rounded-md" 
          classNameInput="bg-white border border-border rounded-md" 
          onSubmit={(keyword) => handleFilter('keyword', keyword)}
        />
        <UserTable 
          users={data?.data || []} 
        />
        <div className="flex justify-end mt-2">
          <Pagination 
            totalPages={data?.meta?.totalPages || 0} 
            currentPage={data?.meta?.page || 1} 
            onPageChange={(page) => handleFilter('page', page.toString())} 
          />
        </div>
      </div>
    </div>
  );
}