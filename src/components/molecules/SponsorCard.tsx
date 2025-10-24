import Image from 'next/image';
import sponsorImage from '@/static/images/sponsor.jpg';
import { Button } from '../ui/button';
import { Ban, Edit, Trash } from 'lucide-react';
import CustomTooltip from '../atoms/CustomTooltip';

export default function SponsorCard({ index }: { index: number }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <div className="font-semibold text-gray-900 mb-2">Sponsor {index + 1}</div>
      <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
        <Image
          src={sponsorImage}
          alt="Sponsor 1"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-sm text-gray-600 line-clamp-3">
        Supercharge your marketing with a powerful, easy-to-use platform built for results.
      </p>
      <div className="flex items-center justify-end gap-[6px] mt-2">
        <CustomTooltip content="Edit">
          <Button variant="outline" className="h-9 w-9 border-none bg-primary text-white hover:bg-primary hover:text-white cursor-pointer">
            <Edit className="h-4 w-4" />
          </Button>
        </CustomTooltip>
        <CustomTooltip content="Inactive">
          <Button variant="outline" className="h-9 w-9 border-none bg-secondary text-primary hover:bg-secondary hover:text-primary cursor-pointer">
            <Ban className="h-4 w-4" />
          </Button>
        </CustomTooltip>
        <CustomTooltip content="Delete">
          <Button variant="outline" className="h-9 w-9 border-none bg-destructive text-white hover:bg-destructive hover:text-white cursor-pointer">
            <Trash className="h-4 w-4" />
          </Button>
        </CustomTooltip>
      </div>
    </div>
  )
}