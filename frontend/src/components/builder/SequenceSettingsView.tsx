import React from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { sequenceActions } from "@/store/sequenceSlice";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock, ShieldCheck, Info } from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const timeOptions = [
  "06:00 AM",
  "07:00 AM",
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
];

export const SequenceSettingsView: React.FC = () => {
  const dispatch = useAppDispatch();
  const { settings } = useAppSelector((s) => s.sequence);

  return (
    <div
      data-testid="sequence-settings-view"
      className="flex h-full flex-col gap-6 overflow-y-auto px-7 py-6"
    >
      <header>
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Sequence Settings
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Configure how your sequence should run and follow automation rules.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* 1. Basic Settings */}
        <Card title="1. BASIC SETTINGS">
          <Field label="Sequence Name">
            <Input
              data-testid="settings-seq-name"
              value={settings.basic.name}
              onChange={(e) =>
                dispatch(
                  sequenceActions.updateBasicSettings({ name: e.target.value })
                )
              }
              className="h-10"
            />
          </Field>
          <Field label="Category">
            <Select
              value={settings.basic.category}
              onValueChange={(v) =>
                dispatch(sequenceActions.updateBasicSettings({ category: v }))
              }
            >
              <SelectTrigger className="h-10" data-testid="settings-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Outreach">Outreach</SelectItem>
                <SelectItem value="Recruiting">Recruiting</SelectItem>
                <SelectItem value="Sales">Sales</SelectItem>
                <SelectItem value="Networking">Networking</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label="Timezone">
            <Select
              value={settings.basic.timezone}
              onValueChange={(v) =>
                dispatch(sequenceActions.updateBasicSettings({ timezone: v }))
              }
            >
              <SelectTrigger className="h-10" data-testid="settings-timezone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="(GMT+5:30) Asia/Kolkata">
                  (GMT+5:30) Asia/Kolkata
                </SelectItem>
                <SelectItem value="(GMT+0:00) UTC">(GMT+0:00) UTC</SelectItem>
                <SelectItem value="(GMT-5:00) America/New_York">
                  (GMT-5:00) America/New_York
                </SelectItem>
                <SelectItem value="(GMT-8:00) America/Los_Angeles">
                  (GMT-8:00) America/Los_Angeles
                </SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </Card>

        {/* 2. Scheduling */}
        <Card title="2. SCHEDULING SETTINGS">
          <div className="text-sm font-medium text-slate-700">Send Between</div>
          <div className="flex items-center gap-2">
            <TimeSelect
              value={settings.scheduling.startTime}
              onChange={(v) =>
                dispatch(sequenceActions.updateScheduling({ startTime: v }))
              }
              testId="settings-start-time"
            />
            <span className="text-slate-400">—</span>
            <TimeSelect
              value={settings.scheduling.endTime}
              onChange={(v) =>
                dispatch(sequenceActions.updateScheduling({ endTime: v }))
              }
              testId="settings-end-time"
            />
            <Clock className="h-4 w-4 text-slate-400" />
          </div>

          <div className="mt-2 text-sm font-medium text-slate-700">
            Days of the week
          </div>
          <div className="flex flex-wrap gap-2">
            {DAYS.map((d) => {
              const active = settings.scheduling.days.includes(d);
              return (
                <button
                  key={d}
                  data-testid={`day-${d}`}
                  onClick={() =>
                    dispatch(sequenceActions.toggleSchedulingDay(d))
                  }
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border-blue-300 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">
            Messages will be sent only on selected days and time window.
          </p>
        </Card>

        {/* 3. Automation Rules */}
        <Card title="3. AUTOMATION RULES">
          <ToggleRow
            label="Stop sequence on reply"
            checked={settings.automation.stopOnReply}
            onChange={(v) =>
              dispatch(sequenceActions.updateAutomation({ stopOnReply: v }))
            }
            testId="auto-stop-on-reply"
          />
          <SelectRow
            label="Max follow-ups"
            value={String(settings.automation.maxFollowups)}
            onChange={(v) =>
              dispatch(
                sequenceActions.updateAutomation({ maxFollowups: Number(v) })
              )
            }
            options={["1", "2", "3", "4", "5"]}
            testId="auto-max-followups"
          />
          <ToggleRow
            label="Wait time randomization"
            checked={settings.automation.waitRandomization}
            onChange={(v) =>
              dispatch(
                sequenceActions.updateAutomation({ waitRandomization: v })
              )
            }
            testId="auto-wait-rand"
          />
          {settings.automation.waitRandomization && (
            <SelectRow
              label="Random range"
              value={settings.automation.randomRange}
              onChange={(v) =>
                dispatch(sequenceActions.updateAutomation({ randomRange: v }))
              }
              options={["± 1 day", "± 2 days", "± 3 days"]}
              testId="auto-random-range"
              indent
            />
          )}
          <SelectRow
            label="Auto stop after"
            value={settings.automation.autoStopAfter}
            onChange={(v) =>
              dispatch(sequenceActions.updateAutomation({ autoStopAfter: v }))
            }
            options={["7 days", "14 days", "30 days", "60 days", "90 days"]}
            testId="auto-stop-after"
          />
        </Card>

        {/* 4. Safety Limits */}
        <Card title="4. SAFETY LIMITS (DAILY)">
          <NumberRow
            label="Connection requests per day"
            value={settings.safety.connectionsPerDay}
            onChange={(v) =>
              dispatch(sequenceActions.updateSafety({ connectionsPerDay: v }))
            }
            testId="safety-connections"
          />
          <NumberRow
            label="Messages per day"
            value={settings.safety.messagesPerDay}
            onChange={(v) =>
              dispatch(sequenceActions.updateSafety({ messagesPerDay: v }))
            }
            testId="safety-messages"
          />
          <NumberRow
            label="Follow-ups per day"
            value={settings.safety.followupsPerDay}
            onChange={(v) =>
              dispatch(sequenceActions.updateSafety({ followupsPerDay: v }))
            }
            testId="safety-followups"
          />
          <NumberRow
            label="Profile visits per day"
            value={settings.safety.profileVisitsPerDay}
            onChange={(v) =>
              dispatch(
                sequenceActions.updateSafety({ profileVisitsPerDay: v })
              )
            }
            testId="safety-visits"
          />
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            These limits help you stay safe and avoid LinkedIn restrictions.
          </div>
        </Card>

        {/* 5. Advanced */}
        <Card title="5. ADVANCED OPTIONS">
          <ToggleRow
            label="Warm-up mode"
            checked={settings.advanced.warmUpMode}
            onChange={(v) =>
              dispatch(sequenceActions.updateAdvanced({ warmUpMode: v }))
            }
            testId="adv-warmup"
            help="Gradually increase activity for new accounts."
          />
          <ToggleRow
            label="Retry failed actions"
            checked={settings.advanced.retryFailed}
            onChange={(v) =>
              dispatch(sequenceActions.updateAdvanced({ retryFailed: v }))
            }
            testId="adv-retry"
            help="Retry failed actions up to 2 times with delay."
          />
          <SelectRow
            label="Delay between actions"
            value={settings.advanced.delayBetween}
            onChange={(v) =>
              dispatch(sequenceActions.updateAdvanced({ delayBetween: v }))
            }
            options={[
              "10 - 30 seconds",
              "30 - 60 seconds",
              "1 - 2 minutes",
              "2 - 5 minutes",
            ]}
            testId="adv-delay"
          />
        </Card>

        {/* 6. Tracking & Analytics */}
        <Card title="6. TRACKING &amp; ANALYTICS">
          <ToggleRow
            label="Track replies"
            checked={settings.tracking.replies}
            onChange={(v) =>
              dispatch(sequenceActions.updateTracking({ replies: v }))
            }
            testId="track-replies"
          />
          <ToggleRow
            label="Track link clicks"
            checked={settings.tracking.linkClicks}
            onChange={(v) =>
              dispatch(sequenceActions.updateTracking({ linkClicks: v }))
            }
            testId="track-clicks"
          />
          <ToggleRow
            label="Track profile views"
            checked={settings.tracking.profileViews}
            onChange={(v) =>
              dispatch(sequenceActions.updateTracking({ profileViews: v }))
            }
            testId="track-views"
          />
          <ToggleRow
            label="Export analytics"
            checked={settings.tracking.exportAnalytics}
            onChange={(v) =>
              dispatch(sequenceActions.updateTracking({ exportAnalytics: v }))
            }
            testId="track-export"
          />
        </Card>
      </div>
    </div>
  );
};

/* ---------- helpers ---------- */
const Card: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div className="flex flex-col gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
      {title}
    </div>
    {children}
  </div>
);

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-slate-600">{label}</label>
    {children}
  </div>
);

const ToggleRow: React.FC<{
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  testId: string;
  help?: string;
}> = ({ label, checked, onChange, testId, help }) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1 text-sm text-slate-700">
        {label} <Info className="h-3 w-3 text-slate-400" />
      </span>
      <Switch data-testid={testId} checked={checked} onCheckedChange={onChange} />
    </div>
    {help && <p className="text-xs text-slate-500">{help}</p>}
  </div>
);

const SelectRow: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  testId: string;
  indent?: boolean;
}> = ({ label, value, onChange, options, testId, indent }) => (
  <div className={`flex items-center justify-between ${indent ? "pl-5" : ""}`}>
    <span className="flex items-center gap-1 text-sm text-slate-700">
      {label} <Info className="h-3 w-3 text-slate-400" />
    </span>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-9 w-[140px] text-sm" data-testid={testId}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

const NumberRow: React.FC<{
  label: string;
  value: number;
  onChange: (v: number) => void;
  testId: string;
}> = ({ label, value, onChange, testId }) => (
  <div className="flex items-center justify-between">
    <span className="flex items-center gap-1 text-sm text-slate-700">
      {label} <Info className="h-3 w-3 text-slate-400" />
    </span>
    <Select
      value={String(value)}
      onValueChange={(v) => onChange(Number(v))}
    >
      <SelectTrigger className="h-9 w-[100px] text-sm" data-testid={testId}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {[5, 10, 15, 20, 25, 30, 40, 50, 75, 100].map((n) => (
          <SelectItem key={n} value={String(n)}>
            {n}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

const TimeSelect: React.FC<{
  value: string;
  onChange: (v: string) => void;
  testId: string;
}> = ({ value, onChange, testId }) => (
  <Select value={value} onValueChange={onChange}>
    <SelectTrigger className="h-10 w-[130px] text-sm" data-testid={testId}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {timeOptions.map((t) => (
        <SelectItem key={t} value={t}>
          {t}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
