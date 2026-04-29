import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { sequenceActions } from "@/store/sequenceSlice";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Search, Info, Type as TypeIcon, ArrowRight, X } from "lucide-react";
import { toast } from "sonner";

interface Props {
  onAddCustomVariable: () => void;
}

export const RightPanel: React.FC<Props> = ({ onAddCustomVariable }) => {
  const dispatch = useAppDispatch();
  const { rightTab } = useAppSelector((s) => s.sequence);

  return (
    <aside
      data-testid="right-panel"
      className="flex h-full w-[340px] flex-shrink-0 flex-col overflow-hidden border-l border-slate-200 bg-white"
    >
      <Tabs
        value={rightTab}
        onValueChange={(v) =>
          dispatch(sequenceActions.setRightTab(v as "template" | "variables" | "settings"))
        }
        className="flex h-full flex-col"
      >
        <TabsList className="grid w-full grid-cols-3 rounded-none border-b border-slate-100 bg-white p-0">
          {(["template", "variables", "settings"] as const).map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              data-testid={`right-tab-${t}`}
              className="relative h-12 rounded-none border-b-2 border-transparent text-[13.5px] font-medium capitalize text-slate-500 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 data-[state=active]:shadow-none"
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="template" className="m-0 flex-1 overflow-y-auto">
          <TemplateTabContent />
        </TabsContent>
        <TabsContent value="variables" className="m-0 flex-1 overflow-y-auto">
          <VariablesTabContent onAddCustomVariable={onAddCustomVariable} />
        </TabsContent>
        <TabsContent value="settings" className="m-0 flex-1 overflow-y-auto">
          <VariablesTabContent onAddCustomVariable={onAddCustomVariable} />
        </TabsContent>
      </Tabs>
    </aside>
  );
};

/* ---------------- TEMPLATE TAB ---------------- */
const TemplateTabContent: React.FC = () => {
  const dispatch = useAppDispatch();
  const { templates, activeTemplateId } = useAppSelector((s) => s.sequence);
  const [search, setSearch] = useState("");

  const filtered = templates.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );
  const defaults = filtered.filter((t) => t.category === "default");
  const premade = filtered.filter((t) => t.category === "premade");

  return (
    <div className="flex flex-col gap-4 px-5 py-5">
      <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Templates <Info className="h-3 w-3 text-slate-400" />
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <Input
            data-testid="template-search"
            placeholder="Search templates…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 pl-8 text-sm"
          />
        </div>
        <Button
          data-testid="new-template-btn"
          variant="outline"
          onClick={() =>
            toast.message("New template", {
              description: "Editing the current sequence as a draft template.",
            })
          }
          className="h-9 gap-1 rounded-lg border-blue-200 px-3 text-sm font-medium text-blue-600 hover:bg-blue-50"
        >
          <Plus className="h-3.5 w-3.5" /> New Template
        </Button>
      </div>

      <div className="flex flex-col gap-2.5">
        {defaults.map((tpl) => {
          const active = tpl.id === activeTemplateId;
          return (
            <button
              key={tpl.id}
              data-testid={`tpl-${tpl.id}`}
              onClick={() => dispatch(sequenceActions.applyTemplate(tpl.id))}
              className={`flex flex-col gap-1 rounded-xl border px-4 py-3 text-left transition ${
                active
                  ? "border-blue-500 bg-blue-50/30 ring-2 ring-blue-100"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-slate-900">
                  {tpl.name}
                </span>
                {tpl.badge && (
                  <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10.5px] font-medium text-emerald-600">
                    {tpl.badge}
                  </span>
                )}
              </div>
              <span className="text-[12.5px] text-slate-500">
                {tpl.description}
              </span>
            </button>
          );
        })}
      </div>

      <button
        data-testid="view-all-tpl"
        onClick={() => toast.info("Template library coming soon")}
        className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
      >
        View all templates <ArrowRight className="h-3.5 w-3.5" />
      </button>

      <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Premade Templates
      </div>

      <div className="flex flex-col gap-2.5">
        {premade.map((tpl) => (
          <div
            key={tpl.id}
            data-testid={`tpl-${tpl.id}`}
            className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[13.5px] font-semibold text-slate-900">
                {tpl.name}
              </span>
              <span className="text-[12.5px] text-slate-500">
                {tpl.description}
              </span>
            </div>
            <Button
              variant="outline"
              data-testid={`tpl-use-${tpl.id}`}
              onClick={() => dispatch(sequenceActions.applyTemplate(tpl.id))}
              className="h-7 rounded-md border-blue-200 px-3 text-xs font-medium text-blue-600 hover:bg-blue-50"
            >
              Use
            </Button>
          </div>
        ))}
      </div>

      <button
        data-testid="browse-all-tpl"
        onClick={() => toast.info("Browsing all templates")}
        className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
      >
        Browse all <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

/* ---------------- VARIABLES + CONDITIONS + BEST PRACTICES ---------------- */
const VariablesTabContent: React.FC<{ onAddCustomVariable: () => void }> = ({
  onAddCustomVariable,
}) => {
  const dispatch = useAppDispatch();
  const { variables, currentStepId, steps } = useAppSelector(
    (s) => s.sequence
  );

  const insertVariable = (key: string) => {
    const ta = document.querySelector<HTMLTextAreaElement>(
      '[data-testid="message-textarea"]'
    );
    const step = steps.find((s) => s.id === currentStepId);
    if (!ta || !step) return;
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

  return (
    <div className="flex flex-col gap-5 px-5 py-5">
      <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Variables <Info className="h-3 w-3 text-slate-400" />
      </div>

      <div className="flex flex-col gap-2">
        {variables.map((v) => (
          <div
            key={v.key}
            data-testid={`var-row-${v.key}`}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 hover:border-blue-300 hover:bg-blue-50/30"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-50">
              <TypeIcon className="h-4 w-4 text-blue-500" />
            </div>
            <div
              className="flex flex-1 cursor-pointer flex-col"
              onClick={() => insertVariable(v.key)}
            >
              <span className="font-mono text-[13px] text-slate-900">
                {`{{${v.key}}}`}
              </span>
              <span className="text-xs text-slate-500">{v.label}</span>
            </div>
            {v.custom && (
              <button
                data-testid={`var-remove-${v.key}`}
                onClick={() => dispatch(sequenceActions.removeVariable(v.key))}
                className="opacity-0 transition group-hover:opacity-100"
              >
                <X className="h-4 w-4 text-slate-400 hover:text-rose-500" />
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        data-testid="add-custom-var-right"
        onClick={onAddCustomVariable}
        className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
      >
        <Plus className="h-3.5 w-3.5" /> Add Custom Variable
      </button>

      {/* Conditions & flow */}
      <div className="rounded-xl border border-slate-200 p-4">
        <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Conditions &amp; Flow
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            After Step 4 (Follow-up #2)
          </div>
          <div className="flex w-full items-stretch justify-center gap-2">
            <div className="flex-1 rounded-lg border border-emerald-200 bg-emerald-50/60 p-2.5 text-center">
              <div className="text-[12px] font-semibold text-emerald-700">
                ✓ If reply received
              </div>
              <div className="text-[11px] text-emerald-700/70">Stop sequence</div>
            </div>
            <div className="flex-1 rounded-lg border border-rose-200 bg-rose-50/60 p-2.5 text-center">
              <div className="text-[12px] font-semibold text-rose-700">
                ↺ If no reply
              </div>
              <div className="text-[11px] text-rose-700/70">
                Go to Step 5
                <br />
                (Final Follow-up)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best practices */}
      <div className="rounded-xl border border-slate-200 p-4">
        <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Best Practices
        </div>
        <ul className="flex flex-col gap-2 text-[13px] text-slate-700">
          {[
            "Keep messages short and personal",
            "Use 2-3 variables for better personalization",
            "Add value or ask a question",
            "Avoid salesy language",
            "Follow up, but don’t overdo it",
          ].map((t) => (
            <li key={t} className="flex items-start gap-2">
              <span className="mt-1 text-emerald-600">✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
