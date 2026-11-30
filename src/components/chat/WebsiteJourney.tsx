import { useEffect, useRef, useState } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe, MessageSquareText, Rocket, Sparkles, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLoadApp } from "@/hooks/useLoadApp";
import { selectedAppIdAtom, previewModeAtom } from "@/atoms/appAtoms";
import { chatInputValueAtom } from "@/atoms/chatAtoms";

/**
 * Brightbuild: the four-step journey (Describe → Preview → Polish → Go Live)
 * shown above the chat, with small celebrations as the user moves along.
 */

type JourneyMessage = { role: string };

const STEPS = [
  { key: "describe", label: "Describe", icon: MessageSquareText },
  { key: "preview", label: "Preview", icon: Sparkles },
  { key: "polish", label: "Polish", icon: Wand2 },
  { key: "live", label: "Go Live", icon: Rocket },
] as const;

export function WebsiteJourney({
  messages,
  isStreaming,
  isPreviewOpen,
  onOpenPreview,
}: {
  messages: readonly JourneyMessage[];
  isStreaming: boolean;
  isPreviewOpen: boolean;
  onOpenPreview: () => void;
}) {
  const appId = useAtomValue(selectedAppIdAtom);
  const setPreviewMode = useSetAtom(previewModeAtom);
  const { app } = useLoadApp(appId);

  const userCount = messages.filter((m) => m.role === "user").length;
  const assistantCount = messages.filter((m) => m.role === "assistant").length;
  const draftReady = assistantCount > 0 && !(isStreaming && assistantCount === 1);
  const changes = Math.max(0, userCount - 1);
  const isLive = Boolean(app?.vercelDeploymentUrl);

  const done = [userCount > 0, draftReady, changes > 0, isLive];
  const current = done.findIndex((d) => !d);
  const progress = (done.filter(Boolean).length / STEPS.length) * 100;

  // Celebrate the moments that matter, once per session.
  const [burst, setBurst] = useState<string | null>(null);
  const seen = useRef({ draft: draftReady, live: isLive, app: appId });
  useEffect(() => {
    if (seen.current.app !== appId) {
      seen.current = { draft: draftReady, live: isLive, app: appId };
      return;
    }
    if (isLive && !seen.current.live) {
      seen.current.live = true;
      setBurst("Your website is live! 🎉");
    } else if (draftReady && !seen.current.draft) {
      seen.current.draft = true;
      setBurst("First draft ready! ✨");
    }
  }, [appId, draftReady, isLive]);
  useEffect(() => {
    if (!burst) return;
    const t = setTimeout(() => setBurst(null), 3200);
    return () => clearTimeout(t);
  }, [burst]);

  const goLive = () => {
    setPreviewMode("publish");
    if (!isPreviewOpen) onOpenPreview();
  };

  return (
    <div className="relative mx-3 mb-2 rounded-xl border border-primary/15 bg-gradient-to-r from-primary/[0.06] via-background to-sky-500/[0.06] px-3 py-2">
      <div className="flex items-center gap-2">
        <ol className="flex flex-1 items-center gap-1" aria-label="Website progress">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isDone = done[i];
            const isCurrent = i === current;
            return (
              <li key={step.key} className="flex flex-1 items-center gap-1 min-w-0">
                <motion.span
                  layout
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs transition-colors",
                    isDone
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : isCurrent
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground",
                  )}
                  animate={isCurrent && !isDone ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                  transition={
                    isCurrent && !isDone
                      ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 0.2 }
                  }
                >
                  {isDone ? <Check className="size-4" /> : <Icon className="size-3.5" />}
                </motion.span>
                <span
                  className={cn(
                    "hidden truncate text-xs font-medium @md:inline",
                    isDone || isCurrent ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {step.label}
                  {step.key === "polish" && changes > 0 && (
                    <span className="ml-1 rounded-full bg-primary/10 px-1.5 text-[10px] text-primary">
                      {changes}
                    </span>
                  )}
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    className={cn(
                      "mx-1 h-0.5 flex-1 rounded-full",
                      isDone ? "bg-emerald-400" : "bg-border",
                    )}
                  />
                )}
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={goLive}
          disabled={!draftReady}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm transition-all",
            "disabled:cursor-not-allowed disabled:opacity-40",
            isLive
              ? "bg-emerald-500 text-white hover:bg-emerald-600"
              : "bg-primary text-primary-foreground hover:shadow-md hover:shadow-primary/30",
          )}
        >
          <Globe className="size-3.5" />
          {isLive ? "Live" : "Go Live"}
        </button>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-border/60">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-500"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>

      <AnimatePresence>
        {burst && (
          <motion.div
            key={burst}
            className="pointer-events-none absolute inset-x-0 top-full z-20 mt-2 flex justify-center"
            initial={{ opacity: 0, y: -8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="relative rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background shadow-xl">
              {burst}
              {Array.from({ length: 14 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 size-1.5 rounded-full"
                  style={{
                    background: ["#2563eb", "#10b981", "#f59e0b", "#ec4899"][i % 4],
                  }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: Math.cos((i / 14) * Math.PI * 2) * 90,
                    y: Math.sin((i / 14) * Math.PI * 2) * 40,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const QUICK_CHANGES = [
  { label: "✨ More animation", prompt: "Make the website feel more alive: add richer scroll animations, staggered reveals and hover micro-interactions." },
  { label: "🎨 New colours", prompt: "Give the website a fresh, premium colour palette that suits the brand. Keep good contrast." },
  { label: "🌙 Dark look", prompt: "Switch the website to an elegant dark design with glowing accents." },
  { label: "🖼️ Better images", prompt: "Replace the images with more striking, on-brand high-quality photos." },
  { label: "📱 Perfect on mobile", prompt: "Check every section on a phone screen and polish the mobile layout and menu." },
  { label: "➕ Add a section", prompt: "Add one impressive new section that this kind of website usually has (for example testimonials, gallery or FAQ), with animation." },
];

/** One-tap change ideas shown above the chat box once a draft exists. */
export function QuickChanges({ visible }: { visible: boolean }) {
  const setInput = useSetAtom(chatInputValueAtom);
  if (!visible) return null;
  return (
    <div className="mx-3 mb-1 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
      {QUICK_CHANGES.map((c) => (
        <button
          key={c.label}
          type="button"
          onClick={() => setInput(c.prompt)}
          className="shrink-0 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:shadow-sm"
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
