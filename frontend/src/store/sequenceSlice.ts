import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  SequenceStep,
  Variable,
  SequenceSettings,
  Template,
  RightTab,
  PreviewMode,
  StepType,
} from "@/types/sequence";
import {
  initialSteps,
  initialVariables,
  initialSettings,
  initialTemplates,
} from "@/data/initialData";

interface SequenceState {
  steps: SequenceStep[];
  variables: Variable[];
  templates: Template[];
  settings: SequenceSettings;
  currentStepId: string;
  rightTab: RightTab;
  previewMode: PreviewMode;
  activeTemplateId: string | null;
  isSaved: boolean;
}

const STORAGE_KEY = "linkedin-sequence-builder-state-v1";

const loadState = (): SequenceState | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SequenceState;
  } catch {
    return null;
  }
};

const defaultState: SequenceState = {
  steps: initialSteps,
  variables: initialVariables,
  templates: initialTemplates,
  settings: initialSettings,
  currentStepId: initialSteps[0].id,
  rightTab: "variables",
  previewMode: "after-accept",
  activeTemplateId: "tpl-founder-connection",
  isSaved: true,
};

const initialState: SequenceState = loadState() ?? defaultState;

const slice = createSlice({
  name: "sequence",
  initialState,
  reducers: {
    setCurrentStep(state, action: PayloadAction<string>) {
      state.currentStepId = action.payload;
    },
    setRightTab(state, action: PayloadAction<RightTab>) {
      state.rightTab = action.payload;
    },
    setPreviewMode(state, action: PayloadAction<PreviewMode>) {
      state.previewMode = action.payload;
    },
    updateStepMessage(
      state,
      action: PayloadAction<{ id: string; message: string }>
    ) {
      const step = state.steps.find((s) => s.id === action.payload.id);
      if (step) {
        step.message = action.payload.message;
        state.isSaved = false;
      }
    },
    toggleStepConfig(
      state,
      action: PayloadAction<{
        id: string;
        key: "addProfileVisit" | "addCustomNoteForSecondDegree";
      }>
    ) {
      const step = state.steps.find((s) => s.id === action.payload.id);
      if (step) {
        step.config[action.payload.key] = !step.config[action.payload.key];
        state.isSaved = false;
      }
    },
    addStep(state, action: PayloadAction<{ type: StepType }>) {
      const type = action.payload.type;
      const id = `step-${Date.now()}`;
      const followupCount = state.steps.filter((s) => s.type === "followup").length;
      const newStep: SequenceStep = {
        id,
        type,
        title:
          type === "connection"
            ? "Connection Request"
            : type === "message"
            ? "Message"
            : type === "followup"
            ? `Follow-up #${followupCount + 1}`
            : type === "wait"
            ? "Wait"
            : type === "condition"
            ? "Condition"
            : "End of Sequence",
        subtitle: type === "connection" ? "with note" : type === "wait" ? "Wait 1 day" : "Day 1",
        charLimit: type === "connection" ? 300 : type === "followup" || type === "message" ? 3000 : 0,
        waitDays: type === "followup" || type === "wait" ? 1 : undefined,
        message:
          type === "followup" || type === "message"
            ? "Hi {{firstName}},\n\n"
            : type === "connection"
            ? "Hi {{firstName}}, would love to connect!"
            : "",
        config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
      };
      // Insert before the End-of-Sequence step if present
      const endIdx = state.steps.findIndex((s) => s.type === "end");
      if (endIdx >= 0) {
        state.steps.splice(endIdx, 0, newStep);
      } else {
        state.steps.push(newStep);
      }
      state.currentStepId = id;
      state.isSaved = false;
    },
    removeStep(state, action: PayloadAction<string>) {
      state.steps = state.steps.filter((s) => s.id !== action.payload);
      if (state.currentStepId === action.payload && state.steps[0]) {
        state.currentStepId = state.steps[0].id;
      }
      state.isSaved = false;
    },
    addVariable(state, action: PayloadAction<Variable>) {
      if (!state.variables.find((v) => v.key === action.payload.key)) {
        state.variables.push({ ...action.payload, custom: true });
        state.isSaved = false;
      }
    },
    removeVariable(state, action: PayloadAction<string>) {
      state.variables = state.variables.filter((v) => v.key !== action.payload);
      state.isSaved = false;
    },
    applyTemplate(state, action: PayloadAction<string>) {
      const tpl = state.templates.find((t) => t.id === action.payload);
      if (!tpl) return;
      state.activeTemplateId = tpl.id;

      // Map template steps onto existing steps, preserving condition + end nodes
      const newSteps: SequenceStep[] = [];
      tpl.steps.forEach((tplStep, idx) => {
        const existing = state.steps.filter(
          (s) => s.type !== "condition" && s.type !== "end"
        )[idx];
        const id = existing?.id ?? `step-tpl-${idx}-${Date.now()}`;
        const isConn = tplStep.type === "connection";
        const isFollow = tplStep.type === "followup";
        const isMsg = tplStep.type === "message";
        const followIdx = tpl.steps
          .slice(0, idx + 1)
          .filter((s) => s.type === "followup").length;
        newSteps.push({
          id,
          type: tplStep.type,
          title: isConn
            ? "Connection Request"
            : isMsg
            ? "Message (After Accept)"
            : isFollow
            ? followIdx === tpl.steps.filter((s) => s.type === "followup").length &&
              followIdx > 1
              ? "Final Follow-up"
              : `Follow-up #${followIdx}`
            : "Step",
          subtitle: isConn
            ? "with note"
            : tplStep.waitDays
            ? `Wait ${tplStep.waitDays} day${tplStep.waitDays > 1 ? "s" : ""}`
            : "Day 1",
          charLimit: isConn ? 300 : 3000,
          waitDays: tplStep.waitDays,
          message: tplStep.message,
          config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
        });
      });

      // Append condition + final followup (if not already in tpl) + end
      const hasCondition = state.steps.find((s) => s.type === "condition");
      const hasEnd = state.steps.find((s) => s.type === "end");
      if (hasCondition) newSteps.push(hasCondition);
      if (hasEnd) newSteps.push(hasEnd);

      state.steps = newSteps;
      state.currentStepId = newSteps[0]?.id ?? "";
      state.isSaved = false;
    },
    addTemplate(state, action: PayloadAction<Template>) {
      state.templates.unshift(action.payload);
      state.isSaved = false;
    },
    updateSettings(state, action: PayloadAction<Partial<SequenceSettings>>) {
      state.settings = { ...state.settings, ...action.payload };
      state.isSaved = false;
    },
    updateBasicSettings(
      state,
      action: PayloadAction<Partial<SequenceSettings["basic"]>>
    ) {
      state.settings.basic = { ...state.settings.basic, ...action.payload };
      state.isSaved = false;
    },
    updateAutomation(
      state,
      action: PayloadAction<Partial<SequenceSettings["automation"]>>
    ) {
      state.settings.automation = {
        ...state.settings.automation,
        ...action.payload,
      };
      state.isSaved = false;
    },
    updateSafety(
      state,
      action: PayloadAction<Partial<SequenceSettings["safety"]>>
    ) {
      state.settings.safety = { ...state.settings.safety, ...action.payload };
      state.isSaved = false;
    },
    updateScheduling(
      state,
      action: PayloadAction<Partial<SequenceSettings["scheduling"]>>
    ) {
      state.settings.scheduling = {
        ...state.settings.scheduling,
        ...action.payload,
      };
      state.isSaved = false;
    },
    toggleSchedulingDay(state, action: PayloadAction<string>) {
      const day = action.payload;
      const days = state.settings.scheduling.days;
      if (days.includes(day)) {
        state.settings.scheduling.days = days.filter((d) => d !== day);
      } else {
        state.settings.scheduling.days = [...days, day];
      }
      state.isSaved = false;
    },
    updateAdvanced(
      state,
      action: PayloadAction<Partial<SequenceSettings["advanced"]>>
    ) {
      state.settings.advanced = {
        ...state.settings.advanced,
        ...action.payload,
      };
      state.isSaved = false;
    },
    updateTracking(
      state,
      action: PayloadAction<Partial<SequenceSettings["tracking"]>>
    ) {
      state.settings.tracking = {
        ...state.settings.tracking,
        ...action.payload,
      };
      state.isSaved = false;
    },
    setReplyDetection(state, action: PayloadAction<boolean>) {
      state.settings.replyDetection = action.payload;
      state.isSaved = false;
    },
    markSaved(state) {
      state.isSaved = true;
    },
  },
});

export const sequenceActions = slice.actions;
export const sequenceReducer = slice.reducer;
export type { SequenceState };
export { STORAGE_KEY };
