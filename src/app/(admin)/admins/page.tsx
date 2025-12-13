"use client";

import useSWR from "swr";
import { useRouter, useSearchParams } from "next/navigation";
import { ApiResponse } from "@/dto/apiResponse.dto";
import Admin from "@/models/admin";
import AdminTable from "@/components/organisms/AdminTable";
import AdminTableSkeleton from "@/components/atoms/skeleton/AdminTableSkeleton";
import Pagination from "@/components/molecules/Pagination";
import SearchInput from "@/components/molecules/SearchInput";
import CommonButton from "@/components/atoms/CommonButton";
import { Plus } from "lucide-react";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function AdminPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allParams = Object.fromEntries(searchParams.entries());
  const queryString = new URLSearchParams(allParams).toString();
  const url = `/api/admin${queryString && `?${queryString}`}`;
  
  const { data, isLoading } = useSWR<ApiResponse<Admin[]>>(url, fetcher);

  const handleFilter = (query: string, value: string) => {
    const newParams = new URLSearchParams(allParams);

    if (query !== 'page') {
      newParams.delete('page');
      newParams.set(query, value);
    } else {
      newParams.set('page', value);
    }

    router.push(`/admins?${newParams.toString()}`);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Admins Management</h1>
      <p className="text-muted-foreground">Manage the admins and their permissions here</p>
      
      <div className="mt-6 flex flex-col gap-4">
        <div className="flex-between">
          <SearchInput 
            className="w-sm border border-border rounded-md shadow-sm" 
            classNameInput="bg-white border border-border rounded-md" 
            onSubmit={(keyword) => handleFilter('keyword', keyword)}
          />
          <CommonButton className="gap-2 px-6">
            <Plus className="h-4 w-4" />
            Create
          </CommonButton>
        </div>
        {isLoading ? (
          <AdminTableSkeleton />
        ) : (
          <>
            <AdminTable 
              admins={data?.data || []} 
            />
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