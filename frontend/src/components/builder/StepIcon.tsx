import React from "react";
import {
  UserPlus,
  MessageSquare,
  Clock,
  GitBranch,
  Square,
  Hourglass,
} from "lucide-react";
import { StepType } from "@/types/sequence";

interface Props {
  type: StepType;
  active?: boolean;
  className?: string;
  size?: "sm" | "md";
}

const styleMap: Record<
  StepType,
  { bg: string; text: string; activeBg: string; activeText: string }
> = {
  connection: {
    bg: "bg-blue-50",
    text: "text-blue-600",
    activeBg: "bg-blue-100",
    activeText: "text-blue-700",
  },
  message: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    activeBg: "bg-emerald-100",
    activeText: "text-emerald-700",
  },
  followup: {
    bg: "bg-violet-50",
    text: "text-violet-600",
    activeBg: "bg-violet-100",
    activeText: "text-violet-700",
  },
  wait: {
    bg: "bg-violet-50",
    text: "text-violet-600",
    activeBg: "bg-violet-100",
    activeText: "text-violet-700",
  },
  condition: {
    bg: "bg-amber-50",
    text: "text-amber-600",
    activeBg: "bg-amber-100",
    activeText: "text-amber-700",
  },
  end: {
    bg: "bg-rose-50",
    text: "text-rose-500",
    activeBg: "bg-rose-100",
    activeText: "text-rose-600",
  },
};

export const StepIcon: React.FC<Props> = ({
  type,
  active,
  className = "",
  size = "md",
}) => {
  const s = styleMap[type];
  const Icon =
    type === "connection"
      ? UserPlus
      : type === "message"
      ? MessageSquare
      : type === "followup"
      ? Clock
      : type === "wait"
      ? Hourglass
      : type === "condition"
      ? GitBranch
      : Square;
  const sizeCls = size === "sm" ? "h-7 w-7" : "h-10 w-10";
  const iconCls = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";
  return (
    <div
      className={`flex ${sizeCls} flex-shrink-0 items-center justify-center rounded-lg ${
        active ? s.activeBg : s.bg
      } ${className}`}
    >
      <Icon
        className={`${iconCls} ${active ? s.activeText : s.text}`}
        strokeWidth={2}
      />
    </div>
  );
};
