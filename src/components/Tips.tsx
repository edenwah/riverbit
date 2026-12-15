import { Lightbulb } from "lucide-react";
import React from "react";

interface TipsProps {
  title?: string;       // optional
  showIcon?: boolean;   // optional
  tips: string[];
}

const Tips: React.FC<TipsProps> = ({ title, showIcon, tips }) => {
  const onlyIcon = showIcon && !title;

  return (
    <div className="flex flex-col items-start bg-zinc-950 py-3 rounded-lg w-full">
      {/* title + icon */}
      {(title || (showIcon && !onlyIcon)) && (
        <div className="flex items-start mb-2 ml-3 gap-2">
          {showIcon && (
            <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-yellow-400" aria-hidden="true" />
          )}
          {title && <span className="text-white text-sm text-left">{title}</span>}
        </div>
      )}

      {/* tips */}
      {tips.map((tip, i) => (
        <div
          key={i}
          className={`flex items-start mx-3 text-sm text-left ${
            onlyIcon ? "gap-2" : ""
          }`}
        >
          {onlyIcon && (
            <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-yellow-400" aria-hidden="true" />
          )}
          <span className={onlyIcon ? "text-white" : "text-[#9D9DAF]"}>{tip}</span>
        </div>
      ))}
    </div>
  );
};

export default Tips;
