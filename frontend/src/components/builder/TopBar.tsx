import React from "react";
import { Button } from "@/components/ui/button";
import { Play, Check, ChevronDown, GripVertical } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { sequenceActions } from "@/store/sequenceSlice";
import { toast } from "sonner";

export const TopBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isSaved, settings, steps } = useAppSelector((s) => s.sequence);

  const handleTest = () => {
    toast.success("Test sequence started", {
      description: `Simulating ${steps.filter((s) => s.type !== "condition" && s.type !== "end").length} steps with sample lead "Anshika Sharma"`,
    });
  };

  const handleSave = () => {
    dispatch(sequenceActions.markSaved());
    toast.success("Sequence saved", {
      description: `"${settings.basic.name}" saved successfully.`,
    });
  };

  return (
    <header
      data-testid="topbar"
      className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6"
    >
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white">
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-[17px] font-semibold tracking-tight text-slate-900">
            Revologic
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-lg px-3 py-1.5">
          <GripVertical className="h-4 w-4 text-slate-400" />
          <span className="text-[15px] font-medium text-slate-800">
            LinkedIn Sequence Builder
          </span>
          <div className="ml-3 flex items-center gap-1 text-emerald-600">
            <Check className="h-4 w-4" strokeWidth={2.5} />
            <span className="text-sm">{isSaved ? "Saved" : "Unsaved"}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          onClick={handleTest}
          data-testid="test-sequence-btn"
          className="h-10 gap-2 rounded-lg border-slate-200 bg-white px-4 font-medium text-slate-800 hover:bg-slate-50"
        >
          <Play className="h-4 w-4" />
          Test Sequence
        </Button>
        <Button
          onClick={handleSave}
          data-testid="save-exit-btn"
          className="h-10 gap-1 rounded-lg bg-blue-600 px-4 font-medium text-white shadow-sm hover:bg-blue-700"
        >
          Save &amp; Exit
          <ChevronDown className="h-4 w-4 opacity-90" />
        </Button>
      </div>
    </header>
  );
};
