import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/store";
import { sequenceActions } from "@/store/sequenceSlice";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export const AddVariableModal: React.FC<Props> = ({ open, onOpenChange }) => {
  const dispatch = useAppDispatch();
  const [key, setKey] = useState("");
  const [label, setLabel] = useState("");

  const reset = () => {
    setKey("");
    setLabel("");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = key.trim().replace(/[^a-zA-Z0-9_]/g, "");
    if (!cleanKey || !label.trim()) {
      toast.error("Both key and label are required");
      return;
    }
    dispatch(
      sequenceActions.addVariable({
        key: cleanKey,
        label: label.trim(),
        custom: true,
      })
    );
    toast.success(`Variable {{${cleanKey}}} added`);
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) reset();
      }}
    >
      <DialogContent
        data-testid="add-var-modal"
        className="max-w-md rounded-2xl"
      >
        <DialogHeader>
          <DialogTitle>Add Custom Variable</DialogTitle>
          <DialogDescription>
            Variables let you personalize messages per recipient.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="var-key">Variable key</Label>
            <Input
              id="var-key"
              data-testid="var-key-input"
              placeholder="e.g. industry"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              autoFocus
            />
            <p className="text-xs text-slate-500">
              Inserted as <span className="font-mono">{`{{${key || "industry"}}}`}</span>
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="var-label">Display label</Label>
            <Input
              id="var-label"
              data-testid="var-label-input"
              placeholder="e.g. Industry"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </div>
          <DialogFooter className="mt-2 gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-testid="var-save-btn"
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Add Variable
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
