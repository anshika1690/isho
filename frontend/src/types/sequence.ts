export type StepType =
  | "connection"
  | "message"
  | "followup"
  | "wait"
  | "condition"
  | "end";

export interface SequenceStep {
  id: string;
  type: StepType;
  title: string;
  subtitle: string;
  charLimit: number;
  message: string;
  waitDays?: number;
  config: {
    addProfileVisit: boolean;
    addCustomNoteForSecondDegree: boolean;
  };
}

export interface Variable {
  key: string;
  label: string;
  custom?: boolean;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: "default" | "premade" | "custom";
  badge?: string;
  steps: { type: StepType; message: string; waitDays?: number }[];
}

export interface SequenceSettings {
  basic: {
    name: string;
    category: string;
    timezone: string;
  };
  scheduling: {
    startTime: string;
    endTime: string;
    days: string[]; // ["Mon","Tue","Wed","Thu","Fri"]
  };
  automation: {
    stopOnReply: boolean;
    maxFollowups: number;
    waitRandomization: boolean;
    randomRange: string;
    autoStopAfter: string;
  };
  safety: {
    connectionsPerDay: number;
    messagesPerDay: number;
    followupsPerDay: number;
    profileVisitsPerDay: number;
  };
  advanced: {
    warmUpMode: boolean;
    retryFailed: boolean;
    delayBetween: string;
  };
  tracking: {
    replies: boolean;
    linkClicks: boolean;
    profileViews: boolean;
    exportAnalytics: boolean;
  };
  replyDetection: boolean;
}

export type RightTab = "template" | "variables" | "settings";
export type PreviewMode = "before-accept" | "after-accept";
