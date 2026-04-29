import React from "react";
import { useAppSelector } from "@/store";
import { useAppDispatch } from "@/store";
import { sequenceActions } from "@/store/sequenceSlice";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Smile,
  Image as ImageIcon,
  Paperclip,
  Send,
  Check,
  CheckCheck,
  UserPlus2,
  Info,
} from "lucide-react";

const renderWithVariables = (
  text: string,
  values: Record<string, string>
): string => {
  return text.replace(/\{\{(\w+)\}\}/g, (_, k) => values[k] || `{{${k}}}`);
};

const sampleValues: Record<string, string> = {
  firstName: "Anshika",
  lastName: "Sharma",
  currentRole: "Co-founder",
  companyName: "Acme Inc.",
  location: "Bengaluru, Karnataka, India",
  mutualConnection: "2",
  achievement: "scaling the product team",
};

export const LinkedInPreview: React.FC = () => {
  const dispatch = useAppDispatch();
  const { steps, currentStepId, previewMode } = useAppSelector(
    (s) => s.sequence
  );
  const step = steps.find((s) => s.id === currentStepId);
  const message = step ? renderWithVariables(step.message, sampleValues) : "";

  return (
    <section
      data-testid="linkedin-preview"
      className="flex h-full w-[400px] flex-shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white"
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          LinkedIn Preview <Info className="h-3 w-3 text-slate-400" />
        </div>
        <Select
          value={previewMode}
          onValueChange={(v) =>
            dispatch(sequenceActions.setPreviewMode(v as "before-accept" | "after-accept"))
          }
        >
          <SelectTrigger
            className="h-8 w-[140px] text-xs"
            data-testid="preview-mode-select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="before-accept">Before Accept</SelectItem>
            <SelectItem value="after-accept">After Accept</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto">
        {/* Profile header */}
        <div className="flex flex-col items-center gap-2 px-5 py-5">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-rose-200 to-orange-200">
            <span className="text-2xl font-semibold text-rose-700">A</span>
          </div>
          <div className="flex items-center gap-1.5 text-[15px] font-semibold text-slate-900">
            Anshika Sharma <span className="text-xs font-normal text-slate-500">• 1st</span>
          </div>
          <div className="text-sm text-slate-700">Co-founder at Acme Inc.</div>
          <div className="text-xs text-slate-500">Bengaluru, Karnataka, India</div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <div className="flex -space-x-1.5">
              <div className="h-5 w-5 rounded-full border-2 border-white bg-blue-200" />
              <div className="h-5 w-5 rounded-full border-2 border-white bg-amber-200" />
            </div>
            2 mutual connections
          </div>
        </div>

        <Divider label="TODAY" />

        {/* Connection note bubble (always shown) */}
        {step && step.type === "connection" && (
          <div className="px-5 pb-3">
            <div className="flex gap-2">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white">
                R
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-slate-100 px-3.5 py-2.5 text-[13.5px] leading-6 text-slate-800">
                {message.split("\n").map((line, i) => (
                  <p key={i} className={i > 0 ? "mt-1.5" : ""}>
                    {line || <>&nbsp;</>}
                  </p>
                ))}
                <div className="mt-1 text-right text-[11px] text-slate-400">
                  10:30 AM
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Connection sent / accepted indicators */}
        {previewMode === "after-accept" && (
          <>
            <div className="flex items-center gap-2 px-5 py-2 text-xs text-emerald-600">
              <Check className="h-3.5 w-3.5" /> Connection request sent
            </div>
            <div className="border-t border-slate-100" />
            <div className="flex items-center gap-2 px-5 py-2 text-xs text-emerald-600">
              <UserPlus2 className="h-3.5 w-3.5" /> You are now connected
            </div>
            <Divider label="TODAY" />

            {/* Outgoing message bubble (after accept) */}
            {step && step.type !== "connection" && step.type !== "end" && step.type !== "condition" && (
              <div className="px-5 pb-3">
                <div className="flex justify-end gap-2">
                  <div className="rounded-2xl rounded-tr-sm bg-blue-50 px-3.5 py-2.5 text-[13.5px] leading-6 text-slate-800">
                    {message.split("\n").map((line, i) => (
                      <p key={i} className={i > 0 ? "mt-1.5" : ""}>
                        {line || <>&nbsp;</>}
                      </p>
                    ))}
                    <div className="mt-1 flex justify-end gap-1 text-[11px] text-blue-500">
                      10:30 AM <CheckCheck className="h-3 w-3" />
                    </div>
                  </div>
                  <div className="h-8 w-8 flex-shrink-0 rounded-full bg-rose-200" />
                </div>
              </div>
            )}

            {step && step.type === "connection" && (
              <div className="px-5 pb-3">
                <div className="flex justify-end gap-2">
                  <div className="rounded-2xl rounded-tr-sm bg-blue-50 px-3.5 py-2.5 text-[13.5px] leading-6 text-slate-800">
                    Hi, thanks for connecting!
                    <div className="mt-1 flex justify-end gap-1 text-[11px] text-blue-500">
                      10:30 AM <CheckCheck className="h-3 w-3" />
                    </div>
                  </div>
                  <div className="h-8 w-8 flex-shrink-0 rounded-full bg-rose-200" />
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 px-5 pb-2 text-xs text-slate-400">
              <div className="flex gap-0.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 [animation-delay:200ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 [animation-delay:400ms]" />
              </div>
              Anshika is typing…
            </div>
          </>
        )}
      </div>

      {/* Input bar */}
      <div className="border-t border-slate-100 bg-white px-4 py-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <div className="text-sm text-slate-400">Write a message…</div>
          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-500">
              <Smile className="h-4 w-4" />
              <ImageIcon className="h-4 w-4" />
              <Paperclip className="h-4 w-4" />
            </div>
            <Send className="h-4 w-4 text-slate-400" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Divider: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-3 px-5 py-2">
    <div className="h-px flex-1 bg-slate-200" />
    <span className="text-[10px] font-semibold tracking-wider text-slate-400">
      {label}
    </span>
    <div className="h-px flex-1 bg-slate-200" />
  </div>
);
