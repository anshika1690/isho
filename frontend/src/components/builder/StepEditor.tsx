import React, { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { sequenceActions } from "@/store/sequenceSlice";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight, Info, Sparkles, Plus } from "lucide-react";
import { StepIcon } from "./StepIcon";

interface Props {
  onAddCustomVariable: () => void;
}

export const StepEditor: React.FC<Props> = ({ onAddCustomVariable }) => {
  const dispatch = useAppDispatch();
  const { steps, currentStepId, variables } = useAppSelector((s) => s.sequence);

  const stepIdx = steps.findIndex((s) => s.id === currentStepId);
  const step = steps[stepIdx];
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Refocus when step changes
    textareaRef.current?.focus();
  }, [currentStepId]);

  if (!step || step.type === "condition" || step.type === "end") {
    return (
      <div className="flex h-full items-center justify-center text-slate-500">
        Select a step on the left to edit its content.
      </div>
    );
  }

  const stepNumber =
    steps.filter((s, i) => i <= stepIdx && s.type !== "condition" && s.type !== "end")
      .length;

  const subtitle =
    step.type === "connection"
      ? "Send a connection request with a personalized note."
      : step.type === "message"
      ? "Send a direct message after the connection is accepted."
      : "Send a follow-up message if there's no reply yet.";

  const insertVariable = (key: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const insert = `{{${key}}}`;
    const newValue = step.message.slice(0, start) + insert + step.message.slice(end);
    dispatch(
      sequenceActions.updateStepMessage({ id: step.id, message: newValue })
    );
    requestAnimationFrame(() => {
      ta.focus();
      const pos = start + insert.length;
      ta.setSelectionRange(pos, pos);
    });
  };

  const goPrev = () => {
    for (let i = stepIdx - 1; i >= 0; i--) {
      if (steps[i].type !== "condition") {
        dispatch(sequenceActions.setCurrentStep(steps[i].id));
        return;
      }
    }
  };
  const goNext = () => {
    for (let i = stepIdx + 1; i < steps.length; i++) {
      if (steps[i].type !== "condition" && steps[i].type !== "end") {
        dispatch(sequenceActions.setCurrentStep(steps[i].id));
        return;
      }
    }
  };

  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto px-7 py-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <StepIcon type={step.type} />
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Step {stepNumber}: {step.title.toUpperCase()}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>
        </div>
        <span
          data-testid="char-limit-badge"
          className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600"
        >
          {step.charLimit} characters limit
        </span>
      </div>

      {/* Connection note */}
      <section className="flex flex-col gap-2">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {step.type === "connection" ? "Connection Note" : "Message"}
        </div>
        <div
          className={`relative rounded-xl border ${
            step.message.length > step.charLimit
              ? "border-rose-300"
              : "border-slate-200"
          } bg-white p-4 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100`}
        >
          <textarea
            ref={textareaRef}
            data-testid="message-textarea"
            value={step.message}
            onChange={(e) =>
              dispatch(
                sequenceActions.updateStepMessage({
                  id: step.id,
                  message: e.target.value,
                })
              )
            }
            rows={9}
            className="w-full resize-none bg-transparent text-[14.5px] leading-7 text-slate-800 outline-none placeholder:text-slate-400"
            placeholder="Write your message here…"
          />
          <div className="absolute bottom-3 right-4 text-xs text-slate-400">
            {step.message.length}/{step.charLimit}
          </div>
        </div>
      </section>

      {/* Available variables */}
      <section className="flex flex-col gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Available Variables
        </div>
        <div className="flex flex-wrap gap-2">
          {variables.map((v) => (
            <button
              key={v.key}
              data-testid={`insert-var-${v.key}`}
              onClick={() => insertVariable(v.key)}
              className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1.5 font-mono text-[12.5px] text-blue-700 transition hover:bg-blue-100"
            >
              {`{{${v.key}}}`}
            </button>
          ))}
          <button
            data-testid="add-custom-var-inline"
            onClick={onAddCustomVariable}
            className="inline-flex items-center gap-1 rounded-md border border-dashed border-blue-300 bg-white px-2.5 py-1.5 text-[12.5px] font-medium text-blue-600 hover:bg-blue-50"
          >
            <Plus className="h-3 w-3" /> Custom Variable
          </button>
        </div>
      </section>

      {/* Advanced options */}
      <section className="flex flex-col gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Advanced Options
        </div>
        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <Checkbox
            data-testid="opt-profile-visit"
            checked={step.config.addProfileVisit}
            onCheckedChange={() =>
              dispatch(
                sequenceActions.toggleStepConfig({
                  id: step.id,
                  key: "addProfileVisit",
                })
              )
            }
          />
          Add profile visit before this step <Info className="h-3 w-3 text-slate-400" />
        </label>
        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <Checkbox
            data-testid="opt-2nd-degree"
            checked={step.config.addCustomNoteForSecondDegree}
            onCheckedChange={() =>
              dispatch(
                sequenceActions.toggleStepConfig({
                  id: step.id,
                  key: "addCustomNoteForSecondDegree",
                })
              )
            }
          />
          Add custom note only for 2nd+ degree connections{" "}
          <Info className="h-3 w-3 text-slate-400" />
        </label>
      </section>

      {/* Info banner */}
      <div className="mt-1 flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm text-blue-700">
        <Sparkles className="h-4 w-4 text-blue-500" />
        {step.type === "connection"
          ? "This connection request will be sent immediately."
          : `This message will be sent ${step.waitDays ? `after ${step.waitDays} day${step.waitDays > 1 ? "s" : ""}` : "on day 1"}.`}
      </div>

      {/* Footer nav */}
      <div className="mt-auto flex items-center justify-between pt-2">
        <Button
          variant="outline"
          onClick={goPrev}
          data-testid="prev-step-btn"
          className="h-10 gap-2 rounded-lg bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" /> Previous Step
        </Button>
        <Button
          onClick={goNext}
          data-testid="next-step-btn"
          className="h-10 gap-2 rounded-lg bg-blue-600 px-5 text-white hover:bg-blue-700"
        >
          Next Step <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
