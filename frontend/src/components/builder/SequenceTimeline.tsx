import React from "react";
import { useAppSelector } from "@/store";
import { StepIcon } from "./StepIcon";
import { ArrowRight } from "lucide-react";
import { StepType } from "@/types/sequence";

export const SequenceTimeline: React.FC = () => {
  const { steps } = useAppSelector((s) => s.sequence);

  // Build a flow: action → wait → action → ... preserving condition/end
  type Node =
    | { kind: "action"; type: StepType; label: string; sub: string }
    | { kind: "wait"; days: number; sub: string }
    | { kind: "condition"; label: string }
    | { kind: "end"; label: string; sub: string };

  const nodes: Node[] = [];
  let currentDay = 0;
  steps.forEach((step) => {
    if (step.type === "connection") {
      nodes.push({
        kind: "action",
        type: "connection",
        label: "Connection Request",
        sub: "Immediately",
      });
    } else if (step.type === "message" || step.type === "followup") {
      const w = step.waitDays ?? 1;
      currentDay += w;
      nodes.push({ kind: "wait", days: w, sub: `${w} day${w > 1 ? "s" : ""}` });
      const label =
        step.type === "message" ? "Message (After Accept)" : step.title;
      nodes.push({
        kind: "action",
        type: step.type,
        label,
        sub: `Day ${currentDay}`,
      });
    } else if (step.type === "wait") {
      const w = step.waitDays ?? 1;
      currentDay += w;
      nodes.push({ kind: "wait", days: w, sub: `${w} day${w > 1 ? "s" : ""}` });
    } else if (step.type === "condition") {
      nodes.push({ kind: "condition", label: "" });
    } else if (step.type === "end") {
      nodes.push({ kind: "end", label: "End", sub: "Stop on reply" });
    }
  });

  return (
    <footer
      data-testid="sequence-timeline"
      className="border-t border-slate-200 bg-white px-6 py-4"
    >
      <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Sequence Flow Timeline
      </div>
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {nodes.map((n, i) => (
          <React.Fragment key={i}>
            {n.kind === "action" && (
              <TimelineCard
                color={
                  n.type === "connection"
                    ? "emerald"
                    : n.type === "message"
                    ? "emerald"
                    : "violet"
                }
                icon={<StepIcon type={n.type} size="sm" />}
                title={n.label}
                sub={n.sub}
              />
            )}
            {n.kind === "wait" && (
              <TimelineCard
                color="violet"
                icon={<StepIcon type="wait" size="sm" />}
                title="Wait"
                sub={n.sub}
              />
            )}
            {n.kind === "condition" && (
              <div className="flex h-12 w-8 items-center justify-center text-amber-500">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path
                    d="M6 4l6 8-6 8M18 4l-6 8 6 8"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
            {n.kind === "end" && (
              <TimelineCard
                color="rose"
                icon={<StepIcon type="end" size="sm" />}
                title="End"
                sub={n.sub}
              />
            )}
            {i < nodes.length - 1 && n.kind !== "condition" && (
              <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-slate-300" />
            )}
          </React.Fragment>
        ))}

        <div className="ml-auto flex items-center gap-4 pl-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Legend
          </span>
          <LegendItem color="emerald" label="Action" />
          <LegendItem color="violet" label="Wait" />
          <LegendItem color="amber" label="Condition" />
          <LegendItem color="rose" label="End" />
        </div>
      </div>
    </footer>
  );
};

const TimelineCard: React.FC<{
  color: "emerald" | "violet" | "rose" | "amber";
  icon: React.ReactNode;
  title: string;
  sub: string;
}> = ({ icon, title, sub }) => (
  <div className="flex flex-shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
    {icon}
    <div className="leading-tight">
      <div className="text-[11.5px] font-semibold text-slate-800">{title}</div>
      <div className="text-[10.5px] text-slate-500">{sub}</div>
    </div>
  </div>
);

const colorMap: Record<string, string> = {
  emerald: "bg-emerald-100 text-emerald-600",
  violet: "bg-violet-100 text-violet-600",
  amber: "bg-amber-100 text-amber-600",
  rose: "bg-rose-100 text-rose-600",
};

const LegendItem: React.FC<{ color: string; label: string }> = ({
  color,
  label,
}) => (
  <div className="flex items-center gap-1.5">
    <span
      className={`flex h-5 w-5 items-center justify-center rounded-md ${colorMap[color]}`}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
    </span>
    <span className="text-xs text-slate-600">{label}</span>
  </div>
);
