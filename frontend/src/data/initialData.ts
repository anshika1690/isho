import { SequenceStep, Variable, SequenceSettings, Template } from "@/types/sequence";

export const initialSteps: SequenceStep[] = [
  {
    id: "step-1",
    type: "connection",
    title: "Connection Request",
    subtitle: "with note",
    charLimit: 300,
    message:
      "Hi {{firstName}},\n\nCame across your profile while researching {{companyName}}.\n\nReally impressed by your work on {{achievement}}.\n\nWould love to connect!",
    config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
  },
  {
    id: "step-2",
    type: "message",
    title: "Message (After Accept)",
    subtitle: "Day 1",
    charLimit: 3000,
    waitDays: 1,
    message:
      "Hi {{firstName}},\n\nThanks for connecting! I noticed you're working on some really interesting things at {{companyName}}.\n\nWould love to learn more about how you're scaling the team.",
    config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
  },
  {
    id: "step-3",
    type: "followup",
    title: "Follow-up #1",
    subtitle: "Wait 2 days",
    charLimit: 3000,
    waitDays: 2,
    message:
      "Hi {{firstName}},\n\nJust wanted to follow up on my last message. Would love to share something that might be valuable for {{companyName}}.\n\nLet me know if you have a few minutes this week.",
    config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
  },
  {
    id: "step-4",
    type: "followup",
    title: "Follow-up #2",
    subtitle: "Wait 3 days",
    charLimit: 3000,
    waitDays: 3,
    message:
      "Hi {{firstName}},\n\nI know inboxes get busy — wanted to bump this to the top.\n\nHappy to share a quick resource that other founders at companies like {{companyName}} have found useful.",
    config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
  },
  {
    id: "step-condition",
    type: "condition",
    title: "If no reply after step 4",
    subtitle: "",
    charLimit: 0,
    message: "",
    config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
  },
  {
    id: "step-5",
    type: "followup",
    title: "Final Follow-up",
    subtitle: "Wait 4 days",
    charLimit: 3000,
    waitDays: 4,
    message:
      "Hi {{firstName}},\n\nLast note from me — totally understand if now isn't the right time.\n\nWishing you continued success at {{companyName}}!",
    config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
  },
  {
    id: "step-end",
    type: "end",
    title: "End of Sequence",
    subtitle: "Stop on reply",
    charLimit: 0,
    message: "",
    config: { addProfileVisit: false, addCustomNoteForSecondDegree: false },
  },
];

export const initialVariables: Variable[] = [
  { key: "firstName", label: "First Name" },
  { key: "lastName", label: "Last Name" },
  { key: "currentRole", label: "Current Role" },
  { key: "companyName", label: "Company Name" },
  { key: "location", label: "Location" },
  { key: "mutualConnection", label: "Number of Mutual Connections" },
  { key: "achievement", label: "Key Achievement / Trigger" },
];

export const initialSettings: SequenceSettings = {
  basic: {
    name: "Founder Outreach - SaaS",
    category: "Outreach",
    timezone: "(GMT+5:30) Asia/Kolkata",
  },
  scheduling: {
    startTime: "09:00 AM",
    endTime: "06:00 PM",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  },
  automation: {
    stopOnReply: true,
    maxFollowups: 3,
    waitRandomization: true,
    randomRange: "± 1 day",
    autoStopAfter: "30 days",
  },
  safety: {
    connectionsPerDay: 20,
    messagesPerDay: 50,
    followupsPerDay: 30,
    profileVisitsPerDay: 30,
  },
  advanced: {
    warmUpMode: true,
    retryFailed: true,
    delayBetween: "30 - 60 seconds",
  },
  tracking: {
    replies: true,
    linkClicks: false,
    profileViews: false,
    exportAnalytics: true,
  },
  replyDetection: true,
};

export const initialTemplates: Template[] = [
  {
    id: "tpl-founder-connection",
    name: "Founder Outreach - Connection",
    description: "Connection request with a personal note",
    category: "default",
    badge: "Default",
    steps: [
      {
        type: "connection",
        message:
          "Hi {{firstName}},\n\nCame across your profile while researching {{companyName}}.\n\nReally impressed by your work on {{achievement}}.\n\nWould love to connect!",
      },
      {
        type: "message",
        waitDays: 1,
        message:
          "Hi {{firstName}},\n\nThanks for connecting! I noticed you're working on some really interesting things at {{companyName}}.\n\nWould love to learn more about how you're scaling the team.",
      },
      {
        type: "followup",
        waitDays: 2,
        message:
          "Hi {{firstName}},\n\nJust wanted to follow up on my last message. Would love to share something that might be valuable for {{companyName}}.",
      },
      {
        type: "followup",
        waitDays: 3,
        message:
          "Hi {{firstName}},\n\nI know inboxes get busy — wanted to bump this to the top.\n\nHappy to share a quick resource.",
      },
      {
        type: "followup",
        waitDays: 4,
        message:
          "Hi {{firstName}},\n\nLast note from me — totally understand if now isn't the right time.\n\nWishing you continued success at {{companyName}}!",
      },
    ],
  },
  {
    id: "tpl-after-accept",
    name: "After Accept - Intro",
    description: "Send after connection is accepted",
    category: "default",
    steps: [
      {
        type: "message",
        waitDays: 1,
        message:
          "Hi {{firstName}},\n\nThanks for accepting! Quick intro — I help {{currentRole}}s at companies like {{companyName}} solve a specific problem. Open to a chat?",
      },
    ],
  },
  {
    id: "tpl-followup-value",
    name: "Follow-up - Value Share",
    description: "Share value if no response",
    category: "default",
    steps: [
      {
        type: "followup",
        waitDays: 2,
        message:
          "Hi {{firstName}},\n\nThought this might be useful for {{companyName}} — sharing a quick resource that other folks in {{currentRole}} roles have found valuable.",
      },
    ],
  },
  {
    id: "tpl-followup-reminder",
    name: "Follow-up - Reminder",
    description: "Gentle reminder message",
    category: "default",
    steps: [
      {
        type: "followup",
        waitDays: 3,
        message:
          "Hi {{firstName}},\n\nJust bumping this — happy to chat whenever works for you.",
      },
    ],
  },
  {
    id: "tpl-final",
    name: "Final Follow-up",
    description: "Last attempt to get a response",
    category: "default",
    steps: [
      {
        type: "followup",
        waitDays: 4,
        message:
          "Hi {{firstName}},\n\nLast note from me — totally get it if timing isn't right. Wishing you the best at {{companyName}}!",
      },
    ],
  },
  {
    id: "tpl-saas",
    name: "SaaS Outreach - General",
    description: "For SaaS founders and decision makers",
    category: "premade",
    steps: [
      {
        type: "connection",
        message:
          "Hi {{firstName}}, building something exciting at {{companyName}} — would love to connect!",
      },
      {
        type: "message",
        waitDays: 1,
        message:
          "Thanks for connecting {{firstName}}! Curious — how are you currently handling growth at {{companyName}}?",
      },
      {
        type: "followup",
        waitDays: 3,
        message:
          "Hi {{firstName}}, sharing a quick playbook other SaaS founders have found useful.",
      },
    ],
  },
  {
    id: "tpl-agency",
    name: "Agency Outreach",
    description: "For marketing & creative agencies",
    category: "premade",
    steps: [
      {
        type: "connection",
        message:
          "Hi {{firstName}}, love the work coming out of {{companyName}} — would be great to connect.",
      },
      {
        type: "message",
        waitDays: 1,
        message:
          "Thanks {{firstName}}! Quick question on how you're scaling client delivery at {{companyName}}.",
      },
    ],
  },
  {
    id: "tpl-recruiter",
    name: "Recruiter Outreach",
    description: "For hiring and talent acquisition",
    category: "premade",
    steps: [
      {
        type: "connection",
        message:
          "Hi {{firstName}}, came across your profile — your work as {{currentRole}} caught my attention. Would love to connect!",
      },
      {
        type: "message",
        waitDays: 1,
        message:
          "Thanks for connecting {{firstName}}! Working on a role that may align with your background — open to a quick chat?",
      },
    ],
  },
];
