import React from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { sequenceActions } from "@/store/sequenceSlice";
import { Plus, GripVertical, Info } from "lucide-react";
import { StepIcon } from "./StepIcon";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const LeftSidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { steps, currentStepId, settings } = useAppSelector((s) => s.sequence);

  return (
    <aside
      data-testid="left-sidebar"
      className="flex h-full w-[280px] flex-shrink-0 flex-col gap-4 overflow-y-auto border-r border-slate-200 bg-slate-50/40 px-4 py-5"
    >
      <div className="flex items-center gap-1.5 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Sequence Steps <Info className="h-3 w-3 text-slate-400" />
      </div>

      <div className="flex flex-col gap-2.5">
        {steps.map((step, idx) => {
          const isActive = step.id === currentStepId;
          if (step.type === "condition") {
            return (
              <div
                key={step.id}
                data-testid={`step-card-${step.id}`}
                className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-500"
              >
                <StepIcon type="condition" size="sm" />
                <span>{step.title}</span>
              </div>
            );
          }
          return (
            <button
              key={step.id}
              data-testid={`step-card-${step.id}`}
              onClick={() => dispatch(sequenceActions.setCurrentStep(step.id))}
              className={`group relative flex items-start gap-3 rounded-xl border px-3 py-3 text-left transition-all ${
                isActive
                  ? "border-blue-500 bg-white shadow-[0_0_0_3px_rgba(59,130,246,0.10)]"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
              }`}
            >
              <StepIcon type={step.type} active={isActive} />
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-semibold leading-tight text-slate-900">
                  {idx + 1}. {step.title}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs text-slate-500">{step.subtitle}</span>
                  {step.charLimit > 0 && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-medium ${
                        step.charLimit === 300
                          ? "bg-blue-50 text-blue-600"
                          : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      {step.charLimit} chars limit
                    </span>
                  )}
                </div>
              </div>
              <GripVertical className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-300 opacity-0 group-hover:opacity-100" />
            </button>
          );
        })}
      </div>

      <AddStepButton />

      <SequenceSettingsCard
        name={settings.basic.name}
        category={settings.basic.category}
        stopOnReply={settings.automation.stopOnReply}
        replyDetection={settings.replyDetection}
      />
    </aside>
  );
};

const AddStepButton: React.FC = () => {
  const dispatch = useAppDispatch();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          data-testid="add-step-btn"
          variant="outline"
          className="h-12 w-full justify-center gap-2 rounded-xl border-dashed border-blue-300 bg-blue-50/40 font-medium text-blue-600 hover:bg-blue-50 hover:text-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add Step
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem
          data-testid="add-step-followup"
          onClick={() => dispatch(sequenceActions.addStep({ type: "followup" }))}
        >
          Follow-up Message
        </DropdownMenuItem>
        <DropdownMenuItem
          data-testid="add-step-message"
          onClick={() => dispatch(sequenceActions.addStep({ type: "message" }))}
        >
          Direct Message
        </DropdownMenuItem>
        <DropdownMenuItem
          data-testid="add-step-wait"
          onClick={() => dispatch(sequenceActions.addStep({ type: "wait" }))}
        >
          Wait Step
        </DropdownMenuItem>
        <DropdownMenuItem
          data-testid="add-step-condition"
          onClick={() => dispatch(sequenceActions.addStep({ type: "condition" }))}
        >
          Condition
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const SequenceSettingsCard: React.FC<{
  name: string;
  category: string;
  stopOnReply: boolean;
  replyDetection: boolean;
}> = ({ name, category, stopOnReply, replyDetection }) => {
  const dispatch = useAppDispatch();
  return (
    <div
      data-testid="sequence-settings-card"
      className="mt-2 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4"
    >
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Sequence Settings
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-600">Sequence Name</label>
        <Input
          data-testid="sidebar-seq-name"
          value={name}
          onChange={(e) =>
            dispatch(sequenceActions.updateBasicSettings({ name: e.target.value }))
          }
          className="h-9 text-sm"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-600">Category</label>
        <Select
          value={category}
          onValueChange={(v) =>
            dispatch(sequenceActions.updateBasicSettings({ category: v }))
          }
        >
          <SelectTrigger className="h-9 text-sm" data-testid="sidebar-category">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Outreach">Outreach</SelectItem>
            <SelectItem value="Recruiting">Recruiting</SelectItem>
            <SelectItem value="Sales">Sales</SelectItem>
            <SelectItem value="Networking">Networking</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-700">Stop sequence on reply</span>
        <Switch
          data-testid="sidebar-stop-on-reply"
          checked={stopOnReply}
          onCheckedChange={(v) =>
            dispatch(sequenceActions.updateAutomation({ stopOnReply: v }))
          }
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-slate-700">
          Reply detection <Info className="h-3 w-3 text-slate-400" />
        </div>
        <Switch
          data-testid="sidebar-reply-detection"
          checked={replyDetection}
          onCheckedChange={(v) => dispatch(sequenceActions.setReplyDetection(v))}
        />
      </div>
    </div>
  );
};
