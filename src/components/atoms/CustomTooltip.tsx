import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface CustomTooltipProps {
  children: React.ReactNode;
  content: string;
}

export default function CustomTooltip({ children, content }: CustomTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {children}
      </TooltipTrigger>
      <TooltipContent>
        <p>{content}</p>
      </TooltipContent>
    </Tooltip>
  )
}