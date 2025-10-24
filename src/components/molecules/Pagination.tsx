'use client';

import { useState } from 'react';
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import CommonButton from '@/components/atoms/CommonButton';

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ totalPages, currentPage, onPageChange }: PaginationProps) {
  const [goToPage, setGoToPage] = useState('');
  const getPageRange = () => {
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    return { start, end };
  };

  const { start, end } = getPageRange();
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const handleGoToPage = () => {
    const page = parseInt(goToPage);
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      setGoToPage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleGoToPage();
    }
  };

  return (
    <div className="flex-center gap-[2px]">
      <CommonButton
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className={`w-8 h-8 p-0 rounded-full bg-transparent text-black transition-colors ${
          currentPage === 1
            ? 'cursor-not-allowed'
            : 'hover:bg-secondary hover:text-primary'
        }`}
      >
        <ChevronsLeft className="w-6 h-6" />
      </CommonButton>

      <CommonButton
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`w-8 h-8 p-0 rounded-full bg-transparent text-black transition-colors ${
          currentPage === 1
            ? 'cursor-not-allowed'
            : 'hover:bg-secondary hover:text-primary'
        }`}
      >
        <ChevronLeft className="w-6 h-6" />
      </CommonButton>

      {pages.map((page) => (
        <CommonButton
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 p-0 rounded-full bg-transparent text-lg text-black transition-colors ${
            page === currentPage
              ? 'bg-primary text-white hover:bg-primary hover:text-white'
              : 'hover:bg-secondary hover:text-primary'
          }`}
        >
          {page}
        </CommonButton>
      ))}

      <CommonButton
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-8 h-8 p-0 rounded-full bg-transparent text-md text-black transition-colors ${
          currentPage === totalPages
            ? 'cursor-not-allowed'
            : 'hover:bg-secondary hover:text-primary'
        }`}
      >
        <ChevronRight className="w-6 h-6" />
      </CommonButton>

      <CommonButton
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className={`w-8 h-8 p-0 rounded-full bg-transparent text-md text-black transition-colors ${
          currentPage === totalPages
            ? 'cursor-not-allowed'
            : 'hover:bg-secondary hover:text-primary'
        }`}
      >
        <ChevronsRight className="w-6 h-6" />
      </CommonButton>

      <div className="flex items-center gap-2 ml-4">
        <span className="text-sm text-gray-600">Go to page</span>
        <Input
          type="number"
          value={goToPage}
          onChange={(e) => setGoToPage(e.target.value)}
          onKeyDown={handleKeyDown}
          min="1"
          max={totalPages}
          className="w-8 h-8 p-0 bg-white text-center shadow-sm text-sm [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
        />
      </div>
    </div>
  );
}