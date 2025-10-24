import SearchInput from "@/components/molecules/SearchInput";
import SponsorCard from "@/components/molecules/SponsorCard";
import CommonButton from "@/components/atoms/CommonButton";
import { Plus } from "lucide-react";

export default function SponsorPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Sponsors Management</h1>
      <p className="text-muted-foreground">Manage your sponsors and their content here</p>

      <div className="mt-6 flex flex-col gap-4">
        <div className="flex-between gap-2">
          <SearchInput 
            className="w-sm border border-border rounded-md shadow-sm" 
            classNameInput="bg-white border border-border rounded-md" 
          />
          <CommonButton className="gap-2">
            <Plus className="h-4 w-4" />
            Add Sponsor
          </CommonButton>
        </div>
      
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <SponsorCard key={index} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}