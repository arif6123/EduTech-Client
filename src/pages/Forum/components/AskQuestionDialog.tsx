import { useEffect, useState, type FormEvent } from "react";
import { MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { NewForumQuestion } from "../forum.types";

interface AskQuestionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tags: readonly string[];
  onSubmit: (question: NewForumQuestion) => void;
}

export default function AskQuestionDialog({
  open,
  onOpenChange,
  tags,
  onSubmit,
}: AskQuestionDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState(tags[0] ?? "");

  useEffect(() => {
    if (!open) {
      setTitle("");
      setDescription("");
      setTag(tags[0] ?? "");
    }
  }, [open, tags]);

  const isValid =
    title.trim().length >= 8 && description.trim().length >= 20 && Boolean(tag);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      tag,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
            <MessageSquarePlus className="h-5 w-5" />
          </div>
          <DialogTitle>Ask the community</DialogTitle>
          <DialogDescription>
            Share a clear question so other students can understand and help.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Question title */}
          <div className="space-y-2">
            <Label htmlFor="forum-question-title">Question title</Label>
            <Input
              id="forum-question-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="What would you like to understand?"
              maxLength={140}
              className="h-10 rounded-xl"
              required
            />
            <p className="text-[11px] text-slate-400">Minimum 8 characters</p>
          </div>

          {/* Question details */}
          <div className="space-y-2">
            <Label htmlFor="forum-question-description">Details</Label>
            <Textarea
              id="forum-question-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Include context, what you have tried, and where you are stuck."
              maxLength={800}
              className="min-h-32 resize-y rounded-xl"
              required
            />
            <p className="text-[11px] text-slate-400">Minimum 20 characters</p>
          </div>

          {/* Primary tag */}
          <div className="space-y-2">
            <Label htmlFor="forum-question-tag">Primary tag</Label>
            <Select value={tag} onValueChange={setTag}>
              <SelectTrigger id="forum-question-tag" className="h-10 cursor-pointer rounded-xl">
                <SelectValue placeholder="Choose a tag" />
              </SelectTrigger>
              <SelectContent>
                {tags.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isValid}
              className="cursor-pointer rounded-xl bg-sky-500 text-white hover:bg-sky-600"
            >
              Publish Question
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
