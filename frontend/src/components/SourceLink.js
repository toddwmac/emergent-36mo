import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "./ui/tooltip";

export const SourceLink = ({ href, tip, children, className = "", testId }) => {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`underline decoration-1 underline-offset-2 ${className}`}
            data-testid={testId || "source-link"}
          >
            {children}
          </a>
        </TooltipTrigger>
        <TooltipContent
          className="z-[10001] bg-[#0A0A0A]/95 border border-[#00FF94]/20 text-[#E2E8F0] text-xs font-mono px-3 py-2 max-w-xs backdrop-blur-sm shadow-[0_0_15px_rgba(0,255,148,0.1)]"
          sideOffset={6}
        >
          <p>{tip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
