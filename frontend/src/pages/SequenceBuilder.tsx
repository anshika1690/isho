import React, { useState } from "react";
import { TopBar } from "@/components/builder/TopBar";
import { LeftSidebar } from "@/components/builder/LeftSidebar";
import { StepEditor } from "@/components/builder/StepEditor";
import { LinkedInPreview } from "@/components/builder/LinkedInPreview";
import { RightPanel } from "@/components/builder/RightPanel";
import { SequenceTimeline } from "@/components/builder/SequenceTimeline";
import { SequenceSettingsView } from "@/components/builder/SequenceSettingsView";
import { AddVariableModal } from "@/components/builder/AddVariableModal";
import { useAppSelector } from "@/store";
import { Toaster } from "@/components/ui/sonner";

const SequenceBuilder: React.FC = () => {
  const { rightTab } = useAppSelector((s) => s.sequence);
  const [varModalOpen, setVarModalOpen] = useState(false);
  const showSettings = rightTab === "settings";

  return (
    <div className="flex h-screen flex-col bg-slate-50/40 text-slate-900">
      <TopBar />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <LeftSidebar />
        <main className="flex min-w-0 flex-1 bg-white">
          <div className="flex min-w-0 flex-1 flex-col">
            {showSettings ? <SequenceSettingsView /> : <StepEditor onAddCustomVariable={() => setVarModalOpen(true)} />}
          </div>
          {!showSettings && <LinkedInPreview />}
        </main>
        <RightPanel onAddCustomVariable={() => setVarModalOpen(true)} />
      </div>
      <SequenceTimeline />

      <AddVariableModal open={varModalOpen} onOpenChange={setVarModalOpen} />
      <Toaster position="top-right" richColors />
    </div>
  );
};

export default SequenceBuilder;
